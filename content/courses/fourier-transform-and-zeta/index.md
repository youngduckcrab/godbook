---
title: 푸리에 변환과 제타 함수의 함수 방정식
title_en: The Fourier Transform and the Functional Equation of the Zeta Function
summary: 실수 전체에서 정의된 함수를 진동하는 지수함수로 풀어 쓰는 푸리에 변환에서 시작해, 반전 공식과 플랑셰렐 공식, 푸아송 합 공식, 세타 함수의 변환식을 거쳐, 리만 제타 함수를 1 을 뺀 복소평면 전체로 넓히고 s 와 1 − s 에서의 값을 잇는 함수 방정식을 증명한 뒤, 이 방정식에서 영점의 자리와 음의 정수에서의 값을 읽는 강의입니다.
level: undergrad
order: 38
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra-2, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, complex-analysis, complex-analysis-2, fourier-series, improper-integrals, multivariable-analysis, stirling-and-de-moivre-laplace, prime-number-theorem, lebesgue-integration, differential-geometry-of-surfaces]
status: complete
planned_units: []
---

푸리에 급수는 주기함수를 $\exp(inx)$들의 합으로 씁니다. 주기가 없는 함수에서는 정수 $n$ 대신 모든 실수 $\xi$의 진동 $\exp(2\pi i x\xi)$가 필요하고, 합은 적분으로 바뀝니다. 함수 $f$에 진동수 $\xi$의 성분이 얼마나 들어 있는지를 적분으로 재어 $\xi$의 함수로 만든 것이 푸리에 변환입니다. 한편 소수의 분포를 다룰 때 쓰는 제타 함수 $\zeta(s) = \sum_{n=1}^{\infty} n^{-s}$은 $\operatorname{Re} s > 1$에서만 급수로 정해집니다. 겉보기에 먼 두 주제를 잇는 것이 정수마다의 $f$의 값을 더한 것과 정수마다의 푸리에 변환의 값을 더한 것이 같다는 푸아송 합 공식입니다.

강의는 복소수값 함수의 이상적분을 다루는 도구에서 시작합니다. 극한, 급수, 또 다른 적분과 이상적분의 순서를 언제 바꿀 수 있는지를 먼저 증명해 두고, 이것으로 푸리에 변환의 성질과 반전 공식, 플랑셰렐 공식을 얻습니다. 푸아송 합 공식을 종 모양의 함수 $\exp(-\pi t x^2)$에 쓰면 세타 함수가 $t$와 $1/t$에서 갖는 값의 관계가 나옵니다. 이 관계를 복소 감마함수와 함께 적분하면 제타 함수가 $1$을 뺀 복소평면 전체로 넓어지고, $s$에서의 값과 $1 - s$에서의 값을 잇는 함수 방정식을 얻습니다. 끝으로 이 방정식에서 음의 짝수의 영점과 음의 홀수에서의 값을 읽고, 나머지 영점이 놓일 수 있는 자리를 좁힙니다.

이상적분 강의의 수렴 판정과 절대수렴, 복소수 강의의 복소 지수함수, 복소해석 강의의 복소수값 함수의 적분과 정칙함수 위에 서 있습니다. 두 변수의 적분은 다변수 해석학 강의의 직사각형 위의 푸비니 정리를 쓰고, 정칙함수열의 극한과 제타 함수의 급수는 소수 정리 강의의 것을 이어받습니다.

푸리에 변환은 Richard S. Laugesen 의 *Harmonic Analysis Lecture Notes*(출처 항목 `laugesen-harmonic-analysis`)를, 제타 함수는 Stephen S. Gelbart 와 Stephen D. Miller 의 *Riemann's Zeta Function and Beyond*(출처 항목 `gelbart-miller-riemann-zeta`)와 David Loeffler, Michael Stoll 의 *Formalizing zeta and L-functions in Lean*(출처 항목 `loeffler-stoll-formalizing-zeta`)을 진술과 용어의 근거로 삼습니다. Laugesen 의 강의록은 르베그 적분을 쓰지만 이 강의는 이상적분만 쓰므로, 그 차이가 있는 증명은 다시 썼습니다. 어디가 다른지는 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 푸리에 변환은 $\exp(-2\pi i x\xi)$를 곱해 적분하는 것으로 정하며, 지수에 $2\pi$를 넣지 않는 책과는 $\xi$의 눈금이 다릅니다.

리만 가설은 진술만 하고, 증명되지 않은 명제라는 것을 밝힙니다. 다음은 이 강의가 다루지 않습니다: 르베그 적분으로 하는 푸리에 변환과 제곱적분가능한 함수 전체의 플랑셰렐 정리, 완화된 초함수, 멜린 변환의 반전, 복소수에서의 스털링 공식, 임계선 위에 영점이 있다는 것과 영점의 개수, 완비 제타 함수를 영점의 곱으로 쓰는 것, 소수와 영점을 잇는 명시 공식, 디리클레 $L$-함수의 함수 방정식, 모듈러 형식, 열방정식. 이 가운데 구간과 실수 전체 위의 열방정식은 뒤의 강의 "편미분방정식 입문"이, 공간의 차원이 둘 이상인 열방정식은 뒤의 강의 "열방정식"이, 모듈러 형식은 뒤의 강의 "모듈러 형식 입문"이 다룹니다. 푸리에 변환을 $\mathbf{L}^2(\mathbb{R}^n)$ 전체로 넓히는 일은 르베그 적분 없이 뒤의 강의 "슈뢰딩거 방정식"이 합니다.
