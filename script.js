$(document).ready(function () {

  // Mobile menu toggle
  $('#menu-btn').click(function () {
    $('#menu').slideToggle(function () {
      // remove jQuery's inline style when closed, so desktop menu still shows
      if ($(this).is(':hidden')) $(this).removeAttr('style');
      else $(this).css('display', 'flex');
    });
  });

  // Slick slider
  if ($('.slider').length) {
    $('.slider').slick({
      autoplay: true,
      autoplaySpeed: 3000,
      prevArrow: '<button class="prev">‹</button>',
      nextArrow: '<button class="next">›</button>'
    });
  }

  // Gallery lightbox
  var lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    $('.gallery-item').click(function (e) {
      e.preventDefault();
      $('#lightbox-image').attr('src', $(this).attr('href')).attr('alt', $(this).find('img').attr('alt'));
      $('#lightbox-caption').text($(this).data('caption'));
      lightbox.showModal();
    });

    $('.lightbox-close').click(function () {
      lightbox.close();
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  }

  // Accordion
  $('.faq').each(function (index) {
    var button = $(this).find('button');
    var answer = $(this).find('p');
    var answerId = 'faq-answer-' + (index + 1);
    button.attr('aria-expanded', 'false').attr('aria-controls', answerId);
    answer.attr('id', answerId).attr('hidden', true);
  });

  $('.faq button').click(function () {
    var answer = $(this).next();
    var isOpen = $(this).attr('aria-expanded') === 'true';

    $('.faq p').not(answer).slideUp().attr('hidden', true);
    $('.faq button').attr('aria-expanded', 'false');
    $('.faq span').text('+');

    if (isOpen) {
      answer.slideUp().attr('hidden', true);
      $(this).attr('aria-expanded', 'false');
      return;
    }

    answer.slideToggle(function () {
      if (answer.is(':visible')) {
        answer.removeAttr('hidden');
        answer.prev().attr('aria-expanded', 'true').find('span').text('−');
      }
    });
  });

  // Search
  $('#search-btn').click(function () {
    var place = $('#location').val().toLowerCase().trim();
    var type = $('#type').val();
    $('.card').each(function () {
      var placeOk = $(this).text().toLowerCase().includes(place);
      var typeOk = type == '' || $(this).data('type') == type;
      $(this).toggle(placeOk && typeOk);
    });
    $('#no-result').toggle($('.card:visible').length == 0);
  });

  // View all properties
  $('#show-all').click(function () {
    $('.card').show();
    $('#no-result').hide();
  });

  // Share buttons
  $('.share').click(function (e) {
    e.preventDefault();
    window.open($(this).data('to') + encodeURIComponent(location.href), '_blank', 'noopener,noreferrer');
  });

  // Show Google Calendar only when a real appointment schedule ID is configured.
  var $calendarFrame = $('.calendar-frame');
  var scheduleId = $calendarFrame.attr('data-schedule-id');
  if ($calendarFrame.length && scheduleId && scheduleId !== 'REPLACE_WITH_YOUR_SCHEDULE_ID') {
    $calendarFrame.empty().append(
      $('<iframe>', {
        src: 'https://calendar.google.com/calendar/appointments/schedules/' +
          encodeURIComponent(scheduleId) + '?gv=true',
        title: 'Book an appointment with SkarduHub',
        loading: 'lazy'
      })
    );
  }

  // Contact form check
  $('#contact-form').submit(function (e) {
    e.preventDefault();
    var name = $('#name').val().trim();
    var email = $('#email').val().trim();
    var phone = $('#phone').val().trim();
    var subject = $('#subject').val().trim();
    var message = $('#message').val().trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phonePattern = /^[0-9+() -]{7,20}$/;

    if (name == '' || email == '' || phone == '' || subject == '' || message == '') {
      $('#form-msg').text('Please fill in all fields.').css('color', 'red');
      $('#contact-form :invalid').first().trigger('focus');
    } else if (name.length < 2) {
      $('#form-msg').text('Name must contain at least 2 characters.').css('color', 'red');
      $('#name').trigger('focus');
    } else if (!emailPattern.test(email)) {
      $('#form-msg').text('Please enter a correct email.').css('color', 'red');
      $('#email').trigger('focus');
    } else if (!phonePattern.test(phone)) {
      $('#form-msg').text('Please enter a valid phone number.').css('color', 'red');
      $('#phone').trigger('focus');
    } else if (subject.length < 3) {
      $('#form-msg').text('Subject must contain at least 3 characters.').css('color', 'red');
      $('#subject').trigger('focus');
    } else if (message.length < 10) {
      $('#form-msg').text('Message must contain at least 10 characters.').css('color', 'red');
      $('#message').trigger('focus');
    } else {
      // opens the user's email app with the message
      location.href = 'mailto:hello@skarduhub.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(message + '\n\nName: ' + name + '\nEmail: ' + email + '\nPhone: ' + phone);
      $('#form-msg').text('Your email app should open. Press send there.').css('color', 'green');
    }
  });

});