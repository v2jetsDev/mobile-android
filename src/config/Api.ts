import Env from 'envs/env'

export default {
    BASE_URL: Env.BASE_URL,
    API_URL: 'api/',
    CHECK_FOCRCE_UPDATE: 'version?platform=android&version=',

    // Auth
    LOGIN_URL: 'auth/login',
    BIOMETRIC_LOGIN_URL: 'auth/biometric',
    SIGN_UP_URL: 'auth/register',
    VERIFY: 'password/activate',
    VALIDATE: 'password/validate-verification-code',
    FILE_UPLOAD: 'file',
    RESEND_VERIFICATION: 'password/resend-verification-code',
    CLIENT_BOOKING_LIST: 'booking/client-booking-list',
    ADDITIONAL_REQUEST: 'flight/client-notes',
    SET_PASSWORD: 'password/set',
    AIRCRAFT_CLASS: 'aircraft-class',
    USER_PROFILE: 'user/me',
    DELETE_ACCOUNT: 'user/me',
    FORGOT_PASSWORD: 'password/reset',

    PRIVACY_POLICY: 'content/privacy-policy',
    // flight_details
    BOOKINGS: 'bookings',
    // aircraft
    FLEET: 'aircraft',
    CHANGE_PASSWORD: 'user/password',
    NEWS: 'news',
    //Contact US
    CONTACT_US: 'contact',

    //Frequent Fliers
    FREQUENT_FLIERS: 'frequent-flier',
    GET_FLIERS: 'fliers',
    POST_FLYER: 'frequent-flier',
    ADD_PASSENGER: 'flight/add-passenger/me',
    DELETE_PASSENGER: 'flight/delete-passenger',
    REPLICATE_PASSENGERS: 'flight/replicate-passengers',
    // Credit Cards
    GET_CARDS: 'user/payment-method',
    DELETE_CARD: 'user/payment-method/delete/',
    // add card
    POST_CARD: 'user/payment-method/add/',
    // set default credit card
    DEFAULT_CARD: 'user/payment-method/default',

    //catering
    CATERING_INFO: 'catering-menu/list',

    POST_DETAILS: 'additional_details',

    //notification
    NOTIFICATION_URL: 'notification',
    NOTIFICATION_COUNT: 'notification/count',
    NOTIFICATION_DELETE_ALL: 'notification/clear-all',

    // search_airport
    AIRPORT: 'airport',

    //configuration
    CONFIGURTION: 'configuration',

    //booking
    BOOKING: 'booking',
    UPDATE_BOOKING: 'booking/update-booking-details/',
    CANCEL_BOOKING: 'booking/cancel',
    RESEND_BOOKING: 'booking/rescind',
    APPROVE_QUOTE: 'booking/approve-quote',
    UPDATE_PAYMENT_METHOD: 'booking/update-payment-method',
    VIEW_CONTRACT: 'content/contract',
    SIGN_CONTRACT: 'signature/sign',
    APPROVE_ADDITIONAL_QUOTE: 'flight/update-additional-quotes/',
    SIGNATURE: 'signature',
    SUBMIT_CONTRACT: 'booking/sign',
    SUBMIT_GUEST_CONTRACT: 'booking/guest/sign',
    GET_PAYMENT: 'payment/',
    GUEST_BOOKING: 'booking/guest/',
    BOOKING_SEARCH_LOG: 'booking/booking-search-log/',

    //associates
    ASSOCIATES: 'sub-account',
    UPDATE_ASSOCIATES: 'user/associate-client/',
    UPDATE_BOOKING_ASSOCIATES: 'booking/update-associate/',
    ADD_ASSOCIATE: 'user',
    SWITCH_ACCOUNT: 'user/switch-client/me',

    //new_user_login
    UPDATE_REMINDER: 'user/me/update-reminder',

    //flight subcription
    FETCH_FLIGHTS: 'flight/subscribe-list',
    SUBSCRIBE: 'subscriber/me',
    SUBSCRIBERS: 'subscriber',
}
