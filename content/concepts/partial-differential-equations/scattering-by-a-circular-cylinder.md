---
title: 원기둥에 의한 산란
title_en: Scattering by a Circular Cylinder
aliases: [원판에 의한 산란, 긴 막대의 산란, 가는 줄의 산란, scattering by a disc, scattering by a sound-soft cylinder]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "35J05", "33C10"]
level: grad
summary: 평면의 부드러운 원판, 곧 공간의 긴 원기둥에 평면파가 부딪혀 퍼지는 파동을 한켈 함수의 급수로 적는다. 급수의 수렴에 필요한 한켈 함수의 크기를 어림하고, 파장에 견준 산란 폭이 반지름이 0 으로 갈 때 로그의 제곱의 역수로만 줄어듦을 증명한다.
requires: [exterior-helmholtz-problem-for-a-ball, scattering-by-a-soft-sphere, hankel-functions, bessel-generating-function, poisson-integral-for-bessel-functions, bessel-function, uniqueness-for-exterior-helmholtz-problems, radiation-condition, far-field-pattern, analyticity-of-helmholtz-solutions, weierstrass-m-test, time-harmonic-waves]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "4.1절 식 (4.3)–(4.12) pp.9–10"
    checked: original
    note: "차원 n ≥ 2 의 공의 바깥에서 방사하는 해를 경계값의 계수로 펼친다. n = 2 이면 ν = 0 이고 이 항목의 (2)는 경계값이 평면파의 −1 배일 때이다. 출처는 순허수 파수까지 다루며 제2종 변형 베셀 함수로 적는다. (1)–(5)의 꼴과 급수의 수렴, 가는 원기둥의 극한의 증명은 이 사이트에서 썼다."
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "3.1절 p.5"
    checked: original
    note: "평면에서 평면파 둘의 곱을 야코비–앙거 전개로 베셀 함수와 각의 지수함수의 이중급수로 적는다. (1)은 그 전개의 하나이며, 출처는 전개를 문헌을 가리키며 쓴다."
  - ref: moiola-spence-acoustic-transmission
    loc: "6.2절 pp.19–20"
    checked: original
    note: "평면의 단위원판에 투과 조건을 준 문제를 각의 푸리에 급수로 풀어 계수를 베셀 함수와 한켈 함수로 적는다. 나누어 푸는 방법은 (2)와 같고, 경계 조건은 이 항목과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $2$이다. $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^2 : \lVert x \rVert > a\}$이고 $x = (r\cos\varphi, r\sin\varphi)$로 쓴다. $\operatorname{J}_m$은 [[bessel-function|베셀 함수]], $\operatorname{Hk}_m$은 [[hankel-functions|한켈 함수]]이다. 들어오는 파동은 $x_1$축 방향의 평면파 $u^i(x) = e^{ikx_1} = e^{ikr\cos\varphi}$이다. 세 번째 좌표에 따르지 않는 공간의 파동으로 보면 원판 $\lVert x \rVert \le a$는 축에 수직으로 소리를 받는 무한히 긴 원기둥이다.

$\overline{E}$에서 연속이고 $E$에서 [[radiation-condition|방사하는 해]]이며 $r = a$에서 $u^i + u^s = 0$인 함수 $u^s$가 정확히 하나 있다. [[time-harmonic-waves|부드러운 벽]]의 산란파이다. $A$를 그 [[far-field-pattern|먼 곳에서의 모양]], $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^1}|A|^2\,d\sigma$라 한다. 차원이 $2$이므로 $\Sigma_{\mathrm{sc}}$는 길이이고 **산란 폭**(scattering width)이라 한다. 다음이 성립한다. 정수 전체에 걸친 급수는 모두 절대수렴한다.

1. (**평면파의 전개**) 모든 $r \ge 0$과 $\varphi$에서
   $$
   e^{ikr\cos\varphi} = \sum_{m \in \mathbb{Z}}i^m\operatorname{J}_m(kr)\,e^{im\varphi}
   $$
   이다.
2. (**산란파**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{m \in \mathbb{Z}}i^m\,\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)} \\
   &\qquad \cdot \operatorname{Hk}_m(kr)\,e^{im\varphi}
   \end{aligned}
   $$
   이다. 급수는 $\mathbb{R}^2 - \{0\}$의 콤팩트 집합마다 편도함수까지 고르게 수렴하고 그곳에서 해이다.
3. (**모양과 산란 폭**)
   $$
   \begin{aligned}
   A &= -\sqrt{\frac{2}{\pi k}}\,e^{-i\pi/4} \\
   &\quad \cdot \sum_{m \in \mathbb{Z}}\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}\,e^{im\varphi}, \\
   \Sigma_{\mathrm{sc}} &= \frac4k\sum_{m \in \mathbb{Z}}\Bigl|\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}\Bigr|^2
   \end{aligned}
   $$
   이다.
4. (**가는 원기둥**) $ka \to 0+$일 때
   $$
   \frac{k\,(\ln(ka))^2}{\pi^2}\,\Sigma_{\mathrm{sc}} \to 1
   $$
   이다.
5. (**한켈 함수의 크기**) $X > 0$이면 양수 $c$, $C$가 있어 모든 자연수 $m$과 $0 < t \le X$인 모든 $t$에서
   $$
   \begin{aligned}
   &c\,(m - 1)!\Bigl(\frac2t\Bigr)^m \le |\operatorname{Hk}_m(t)| \\
   &\qquad \le C\,(m - 1)!\Bigl(\frac2t\Bigr)^m
   \end{aligned}
   $$
   이다.
:::

:::english
The space dimension is $2$. Let $k > 0$, $a > 0$, $E = \{x \in \mathbb{R}^2 : \lVert x \rVert > a\}$ and write $x = (r\cos\varphi, r\sin\varphi)$. Let $\operatorname{J}_m$ be the Bessel functions and $\operatorname{Hk}_m$ the Hankel functions. The incoming wave is the plane wave $u^i(x) = e^{ikx_1} = e^{ikr\cos\varphi}$ along the $x_1$-axis. Read as a wave in space that does not depend on the third coordinate, the disc $\lVert x \rVert \le a$ is an infinitely long cylinder hit by sound perpendicular to its axis.

There is exactly one function $u^s$ that is continuous on $\overline{E}$, an outgoing solution in $E$, and satisfies $u^i + u^s = 0$ for $r = a$. It is the scattered wave of a sound-soft wall. Let $A$ be its far field pattern and $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^1}|A|^2\,d\sigma$. In dimension $2$ this is a length, called the **scattering width**. The following hold. All series over the integers converge absolutely.

1. (**Expansion of the plane wave**) For all $r \ge 0$ and $\varphi$,
   $$
   e^{ikr\cos\varphi} = \sum_{m \in \mathbb{Z}}i^m\operatorname{J}_m(kr)\,e^{im\varphi} .
   $$
2. (**Scattered wave**)
   $$
   \begin{aligned}
   u^s(x) &= -\sum_{m \in \mathbb{Z}}i^m\,\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)} \\
   &\qquad \cdot \operatorname{Hk}_m(kr)\,e^{im\varphi} .
   \end{aligned}
   $$
   The series converges with all derivatives uniformly on compact subsets of $\mathbb{R}^2 - \{0\}$ and is a solution there.
3. (**Pattern and scattering width**)
   $$
   \begin{aligned}
   A &= -\sqrt{\frac{2}{\pi k}}\,e^{-i\pi/4} \\
   &\quad \cdot \sum_{m \in \mathbb{Z}}\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}\,e^{im\varphi}, \\
   \Sigma_{\mathrm{sc}} &= \frac4k\sum_{m \in \mathbb{Z}}\Bigl|\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}\Bigr|^2 .
   \end{aligned}
   $$
4. (**Thin cylinders**) As $ka \to 0+$,
   $$
   \frac{k\,(\ln(ka))^2}{\pi^2}\,\Sigma_{\mathrm{sc}} \to 1 .
   $$
5. (**Size of the Hankel functions**) For $X > 0$ there are positive $c$, $C$ such that for all natural numbers $m$ and all $0 < t \le X$
   $$
   \begin{aligned}
   &c\,(m - 1)!\Bigl(\frac2t\Bigr)^m \le |\operatorname{Hk}_m(t)| \\
   &\qquad \le C\,(m - 1)!\Bigl(\frac2t\Bigr)^m .
   \end{aligned}
   $$
:::

## 직관

계산의 순서는 공에서와 같습니다. 평면파를 각도의 무늬 $e^{im\varphi}$로 나누고, 무늬마다 밖으로 나가는 파동 $\operatorname{Hk}_m(kr)e^{im\varphi}$를 더해 표면에서 $0$을 만듭니다. 다른 것은 파장이 길 때입니다.

공은 반지름이 줄면 산란 단면적이 $4\pi a^2$으로 함께 줄어 사라졌습니다. 원기둥은 그렇지 않습니다. 가는 원기둥의 산란 폭은 반지름이 아니라 파장에 비례하고, 반지름은 로그 안에만 들어 있습니다. 반지름을 천분의 일로 줄여도 로그는 얼마 바뀌지 않습니다. 가는 쇠줄을 파장보다 촘촘하게 늘어놓은 그물이 전파를 막는 데에도 이 성질이 한몫합니다.

왜 이런 차이가 날까요. 표면의 압력을 $0$으로 만들려면 원천을 표면에 놓아야 합니다. 공간에서 작은 공은 점원에 가깝고, 점원의 파동은 가까이에서 $\frac1r$로 커지므로 아주 약한 점원으로도 표면의 값을 맞출 수 있습니다. 평면에서는 가까이에서 로그로만 커집니다. 그래서 반지름이 작아져도 원천을 그다지 약하게 할 수 없습니다.

## 증명

:::idea
(5)를 먼저 보인다. $\operatorname{Hk}_m(t)$에 $(t/2)^m/(m - 1)!$을 곱한 수열은 점화식에 의해 고르게 수렴하고, 론스키안 꼴의 등식에 의해 극한이 $0$이 아니다. 이것으로 급수를 누르면 공에서와 같은 길을 갈 수 있다.
:::

:::hint[1]
$a_m = \operatorname{Hk}_m(t)\frac{(t/2)^m}{(m-1)!}$로 두고 $a_{m+1}$을 $a_m$과 $a_{m-1}$로 적는다.
:::

:::hint[2]
$|\operatorname{J}_m\operatorname{Hk}_{m+1} - \operatorname{J}_{m+1}\operatorname{Hk}_m| = \frac{2}{\pi t}$와 $|\operatorname{J}_m(t)| \le \frac{1}{m!}\bigl(\frac t2\bigr)^m$을 쓴다.
:::

:::proof
**5의 증명.** $0 < t \le X$에서 $a_m(t) = \operatorname{Hk}_m(t)\frac{(t/2)^m}{(m-1)!}$($m \ge 1$)이라 하자. 한켈 함수의 (5)의 (ii)에 의해 $t \to 0+$일 때 $a_m(t) \to -\frac i\pi$이므로, $a_m(0) = -\frac i\pi$로 두면 $a_m$은 $[0, X]$에서 연속이다. 한켈 함수의 (3)의 (ii)에서 $m \ge 2$이면
$$
\begin{aligned}
&a_{m+1}(t) = a_m(t) \\
&\quad - \frac{t^2}{4m(m - 1)}\,a_{m-1}(t) \quad (\mathrm{R})
\end{aligned}
$$
이고 $t = 0$에서도 맞다. $M_m$을 $a_1, \dots, a_m$의 $[0, X]$에서의 절댓값의 최댓값이라 하면 $M_{m+1} \le \bigl(1 + \frac{X^2}{4m(m-1)}\bigr)M_m$이고, $\sum\frac{1}{m(m-1)}$이 수렴하므로 $M_m$은 어떤 $C$ 이하이다. 이것이 오른쪽 부등식이다. (R)에서 $|a_{m+1} - a_m| \le \frac{CX^2}{4m(m-1)}$이므로 $(a_m)$은 $[0, X]$에서 어떤 연속함수 $a_\infty$로 고르게 수렴한다.

$t > 0$이라 하자. 한켈 함수의 (3)의 (iii)에 의해
$$
\frac{2}{\pi t} \le |\operatorname{J}_m\operatorname{Hk}_{m+1}| + |\operatorname{J}_{m+1}\operatorname{Hk}_m|
$$
이고([[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (3)의 (i)에서 $|\operatorname{J}_m(t)| \le \frac{1}{m!}(\frac t2)^m$) 오른쪽은
$$
\frac2t|a_{m+1}(t)| + \frac{t}{2m(m + 1)}|a_m(t)|
$$
이하이다. $m \to \infty$에서 $|a_\infty(t)| \ge \frac1\pi$이고 $t = 0$에서는 등식이다. 고르게 수렴하므로 어떤 $m_0$부터는 $[0, X]$에서 $|a_m| \ge \frac{1}{2\pi}$이다. $m < m_0$이면 $a_m$은 $[0, X]$에서 연속이고 영점이 없으므로(한켈 함수의 (2)의 (ii)) 절댓값의 최솟값이 양수이다. 유한 개의 최솟값과 $\frac{1}{2\pi}$ 가운데 가장 작은 것이 $c$이다.

**1의 증명.** [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (2)에서 $2\cos m\varphi = e^{im\varphi} + e^{-im\varphi}$로 쓴 것이다. $\operatorname{J}_{-m} = (-1)^m\operatorname{J}_m$이므로 $i^{-m}\operatorname{J}_{-m} = i^m\operatorname{J}_m$이다.

**2의 증명.** 하나뿐인 것은 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (3)이다. $\operatorname{Hk}_{-m} = (-1)^m\operatorname{Hk}_m$이므로 $-m$번째 항은 $m$번째 항에서 $e^{im\varphi}$를 $e^{-im\varphi}$로 바꾼 것이다. $0 < r_1 \le a \le r_2$이면 (5)를 $X = kr_2$로 쓰고 $|\operatorname{J}_m(ka)| \le \frac{1}{m!}(\frac{ka}{2})^m$을 쓰면 $r_1 \le r \le r_2$에서
$$
\begin{aligned}
&\Bigl|\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}\operatorname{Hk}_m(kr)\Bigr| \\
&\ \le \frac{C}{c\,m!}\Bigl(\frac{ka}{2}\Bigr)^m\Bigl(\frac{a}{r_1}\Bigr)^m
\end{aligned}
$$
이다($m \ge 1$). $m$에 대한 합이 유한하므로 급수는 그곳에서 고르게 수렴한다([[weierstrass-m-test|바이어슈트라스 판정법]]). 항은 [[radiation-condition|방사 조건]]의 (2)의 (iii)에 의해 $r > 0$에서 방사하는 해이므로, [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (6)에 의해 합도 그렇고, [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 편도함수의 급수도 고르게 수렴한다. $r = a$에서 합은 (1)에 의해 $-u^i$이다.

**3의 증명.** $m \ge 0$일 때 $\operatorname{Hk}_m(kr)e^{\pm im\varphi}$의 모양은 $\sqrt{\frac{2}{\pi k}}\,e^{-i\pi/4}(-i)^me^{\pm im\varphi}$이다(먼 곳에서의 모양의 (4)의 (ii)). $i^m(-i)^m = 1$이고, 공의 바깥 문제의 (6)에 의해 부분합의 모양이 $A$로 고르게 수렴한다. $A$의 부분합은 $e^{im\varphi}$의 유한 일차결합이므로 그 절댓값의 제곱의 적분은 계수의 제곱의 합의 $2\pi$배이고, $\frac{2}{\pi k}\cdot2\pi = \frac4k$이다.

**4의 증명.** $t = ka \le 1$이라 하자. (5)에서 $m \ge 1$이면 $\bigl|\frac{\operatorname{J}_m(t)}{\operatorname{Hk}_m(t)}\bigr| \le \frac{1}{c\,m!\,(m-1)!}\bigl(\frac t2\bigr)^{2m}$이므로 $m \ne 0$인 항의 합은 어떤 $C'$에 대하여 $C't^4$ 이하이다. $m = 0$이면 $\operatorname{J}_0(t) \to 1$이고 한켈 함수의 (5)의 (i)에 의해 $\frac{\operatorname{Hk}_0(t)}{\ln t} \to \frac{2i}{\pi}$이다. 그러므로
$$
\begin{aligned}
&\frac{k(\ln t)^2}{\pi^2}\Sigma_{\mathrm{sc}} = \frac{4}{\pi^2}(\ln t)^2 \\
&\qquad \cdot \Bigl(\Bigl|\frac{\operatorname{J}_0(t)}{\operatorname{Hk}_0(t)}\Bigr|^2 + O(t^4)\Bigr)
\end{aligned}
$$
은 $\frac{4}{\pi^2}\cdot\frac{\pi^2}{4} = 1$로 수렴한다.
:::

## 예시와 반례

:::example[반지름과 견준 산란 폭]
$a = 1$일 때 (3)의 급수를 더해 그림자의 폭의 두 배인 $4a$로 나누면 다음과 같습니다.

| $ka$ | $\Sigma_{\mathrm{sc}}/(4a)$ |
|---|---|
| $0.01$ | $9.967$ |
| $0.1$ | $2.972$ |
| $1$ | $1.478$ |
| $5$ | $1.169$ |
| $20$ | $1.067$ |

$ka = 0.01$인 가는 줄은 자기 지름의 약 스무 배의 폭에 해당하는 에너지를 흩뜨립니다.
:::

:::example[로그는 느리다]
(4)의 왼쪽의 값은 $ka = 10^{-2}$에서 $0.857$, $10^{-4}$에서 $0.948$, $10^{-8}$에서 $0.980$입니다. 극한은 맞지만 실제 계산에는 쓰기 어렵고, (3)의 $m = 0$인 항을 그대로 쓰는 것이 낫습니다.
:::

:::counterexample[공의 결과에서 반지름의 제곱을 반지름으로 바꾸기]
작은 공에서 $\Sigma_{\mathrm{sc}} \approx 4\pi a^2$이었으니 가는 원기둥에서는 반지름에 비례한다고 짐작하기 쉽습니다. 그러나 (4)에 의해 $\Sigma_{\mathrm{sc}}/a$는 $ka \to 0+$일 때 $\frac{\pi^2}{ka(\ln(ka))^2}$처럼 $\infty$로 갑니다. [[scattering-by-a-soft-sphere|부드러운 공에 의한 산란]]의 (4)와 달리 반지름으로 나눈 극한이 없습니다.
:::

:::counterexample[파수를 0 으로 보낸 극한]
$a$와 $r$를 고정하고 $k \to 0+$으로 보내면 들어오는 파동은 $1$로 가고, (2)의 $m = 0$인 항은 $-\frac{\operatorname{J}_0(ka)}{\operatorname{Hk}_0(ka)}\operatorname{Hk}_0(kr)$로 $-1$에 수렴하며 나머지는 $0$으로 갑니다. 전체 파동은 어디서나 $0$으로 갑니다. 공에서는 $1 - \frac ar$가 남았습니다. 평면의 라플라스 방정식에는 원판에서 $0$이고 먼 곳에서 $1$인 해가 없다는 사실이 이렇게 나타납니다.
:::

## 확인 질문

:::check[원기둥에 닿은 표면의 조건이 단단한 벽이면 (2)의 계수는 무엇으로 바뀌나요?]
표면에서 $r$로 미분한 값을 맞추어야 하므로 $\frac{\operatorname{J}_m(ka)}{\operatorname{Hk}_m(ka)}$가 $\frac{\operatorname{J}_m'(ka)}{\operatorname{Hk}_m'(ka)}$로 바뀝니다. 차수마다 $r = a$에서 미분이 지워지는지 확인하면 됩니다.
:::

:::check[Σ_sc 를 k 로 곱한 수가 ka 에만 따르는 까닭은 무엇인가요?]
(3)의 합이 $ka$만의 함수이기 때문입니다. 길이의 단위를 바꾸어도 $ka$는 그대로이므로 산란 폭은 $\frac1k$에 $ka$의 함수를 곱한 꼴일 수밖에 없습니다.
:::
