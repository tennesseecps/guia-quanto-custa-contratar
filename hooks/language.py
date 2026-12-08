"""Declare the guide's language with the BCP 47 spelling in rendered HTML."""
import re


def _set_language(html):
    return re.sub(
        r'(<html\b[^>]*\blang=")[^"]*(")',
        r'\g<1>pt-BR\2',
        html,
        count=1,
    )


def on_post_page(output, page, config):
    return _set_language(output)


def on_post_template(output_content, template_name, config):
    if template_name.endswith(".html"):
        return _set_language(output_content)
    return output_content
