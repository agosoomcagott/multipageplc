$(document).ready(function(){
    
    $(".carousel").carousel( { //! configure carousel slide time
        interval: 5000, // set to 5s
        pause: "hover" // slide pauses on hover
    } );

    $(function () { //! video play
        
        $(".video").click(function () { // to activate autoplay.
            let theModal = $(this).data("target"),
                videoSRC = $(this).attr("data-video"),
                videoSRCauto = videoSRC + "?modestbranding=1&rel=0&controls=0&showinfo=0&html5=1&autoplay=1";
            $(theModal + " iframe").attr("src", videoSRCauto);

            $(theModal + " button.close").click(function () {
                $(theModal + " iframe").attr("src", videoSRC);
            } );
        } );

    } );
    
    $(document).on("click", "[data-toggle='lightbox']", function (event) { //! lightbox
        event.preventDefault();
        $(this).ekkoLightbox();
    } );

} );