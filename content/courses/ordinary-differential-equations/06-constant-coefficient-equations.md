---
title: 상수계수 선형 방정식
summary: 계수가 모두 상수인 n계 선형 방정식을 미분 사상 𝖣 에 방정식의 특성다항식을 대입한 사상의 핵으로 보고, 실계수 다항식을 서로소인 (X − r)^m 과 ((X − a)² + b²)^k 의 곱으로 쪼개어 해 공간을 인수마다의 해 공간으로 나눈다. 실근 r 에서는 t^j exp(rt), 복소수 근 a ± bi 에서는 t^j exp(at)cos(bt) 와 t^j exp(at)sin(bt) 가 해이고, 이것들을 모으면 해 공간의 기저가 된다. 오른쪽이 지수함수와 다항함수, 코사인·사인의 곱이면 같은 꼴의 특수해를 찾는 미정계수법도 증명한다.
concepts:
  - factorization-of-real-polynomials
  - constant-coefficient-linear-equation
  - exponential-solutions-and-repeated-roots
  - real-solutions-from-complex-roots
---

[[factorization-of-real-polynomials|실계수 다항식의 인수분해]]는 실수 계수 다항식을 실수 안에서 더는 쪼갤 수 없는 조각으로 나눕니다. 조각은 일차식 $X - r$과, $b > 0$인 이차식 $(X - a)^2 + b^2$뿐입니다. 뒤의 것은 켤레인 두 복소수 근 $a + bi$, $a - bi$를 함께 가진 이차식입니다. 같은 조각을 모아 거듭제곱으로 쓰면 서로 다른 조각의 거듭제곱들은 둘씩 서로소가 되어, 선형대수 4 강의의 [[kernel-decomposition|서로소인 인수와 핵의 분해]]처럼 서로소인 인수마다 따로 다루는 정리에 넣을 수 있는 꼴이 됩니다.

이 항목은 다항식환과 체 강의의 [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]와 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 "복소수체는 대수적으로 닫혀 있다"를 씁니다. 실수 계수 다항식의 복소수 근은 계수를 $\iota$로 옮긴 복소수 계수 다항식의 근으로 정하고, 복소수 강의의 [[roots-of-real-polynomial-functions|실계수 다항함수의 복소수 근]]과 같은 것임을 진술합니다.

[[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]은 5단원의 $n$계 선형 방정식 가운데 계수가 모두 상수인 것을 다룹니다. 계수로 만든 모닉 다항식 $f = X^n + a_{n-1}X^{n-1} + \cdots + a_0$을 방정식의 특성다항식이라 하고, 행렬의 특성다항식 $p_A$와 헷갈리지 않게 기호 없이 "방정식의 특성다항식"이라고 부릅니다. 구간 $I$ 위에서 무한 번 미분가능한 함수의 공간 $\mathcal{Y}_I$와 미분 사상 $\mathsf{D}$를 두면, 동차 방정식의 해 공간은 $f$에 $\mathsf{D}$를 대입한 사상의 핵 $\operatorname{Ker} f(\mathsf{D})$입니다. $\mathcal{Y}_I$는 유한차원이 아니지만, 선형대수 4 강의의 다항식 대입과 핵의 분해는 유한차원을 요구하지 않으므로 그대로 쓰입니다. 같은 항목은 동반행렬의 특성다항식이 $(-1)^nf$라는 것도 보입니다.

이 단원의 계산은 $E_c$를 곱하면 $\mathsf{D} - c\,i_{\mathcal{Y}_I}$가 $\mathsf{D}$로 바뀐다는 식 하나에 기댑니다. [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]은 이것으로 특성다항식이 $(X - r)^m$인 방정식의 해 공간의 기저가 $t^j\exp(rt)$ ($0 \le j < m$)라는 것을 보입니다. 출처는 중근의 해 $t\exp(rt)$를 가까운 두 근의 극한으로 설명하지만, 여기서는 거듭제곱 함수의 일차독립과 5단원의 차원으로 증명합니다.

[[real-solutions-from-complex-roots|복소수 근에서 얻는 실수 해]]는 실근이 없는 인수 $(X - a)^2 + b^2$를 다룹니다. 출처들은 복소수값 함수 $\exp((a + bi)t)$의 실수부와 허수부를 해로 읽지만, 여기서는 복소수값 함수를 미분하지 않고 실수만으로 계산합니다. $\exp(at)$를 떼어 내면 남는 사상은 $\mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$이고, 이것이 $t^j\cos(bt)$와 $t^j\sin(bt)$의 $t$의 차수를 낮춥니다. 복소수는 "$(X - a)^2 + b^2$이 특성다항식을 나누는 것은 $a + bi$가 그 복소수 근일 때"라는 이름을 잇는 데만 씁니다.
