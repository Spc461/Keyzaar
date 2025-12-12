from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="synthid-remover",
    version="1.0.0",
    author="Keyzaar",
    description="A tool to remove Google Gemini Synthid watermarks from images",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/keyzaar/synthid-remover",
    packages=find_packages(),
    classifiers=[
        "Development Status :: 4 - Beta",
        "Intended Audience :: Developers",
        "Topic :: Multimedia :: Graphics :: Graphics Conversion",
        "License :: OSI Approved :: MIT License",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
    ],
    python_requires=">=3.8",
    install_requires=[
        "numpy>=1.21.0",
        "opencv-python>=4.5.0",
        "Pillow>=9.0.0",
        "scipy>=1.7.0",
        "click>=8.0.0",
        "tqdm>=4.62.0",
    ],
    entry_points={
        "console_scripts": [
            "synthid-remover=synthid_remover.cli:main",
        ],
    },
)
