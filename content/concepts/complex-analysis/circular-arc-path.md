---
title: 원호 경로
title_en: Circular Arc Paths
aliases: [원호, 호, circular arc, arc of a circle, arc path]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "중심과 반지름과 두 각을 정해, 원 경로와 같은 식을 닫힌구간 하나 위에서만 따라가는 C¹ 경로를 원호 경로로 정의한다. 그 도함수와 시작점·끝점, 길이가 반지름과 각의 차의 곱이라는 것, 구간을 한 점에서 둘로 나누면 원호 위의 적분이 두 원호 위의 적분의 합이 된다는 것, 두 각의 지수함수 값의 차가 각의 차로 눌린다는 것을 증명한다."
requires: [absolute-value, complex-exponential-function, complex-field, complex-number, continuity-of-complex-exponential, definition-of-pi, derivative-of-complex-valued-function, function, fundamental-theorem-for-complex-valued-functions, image-and-preimage, integral-of-complex-valued-function, integrals-over-circles, interval, length-of-path-and-ml-inequality, modulus-of-complex-number, order-properties-of-reals, path-in-the-complex-plane, path-integral, periodicity-of-trigonometric-functions, riemann-integral, subspace-and-continuity, unit-circle-parametrization]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.1절 Line integrals, Definition 3.1.1 (p.52); Remark 3.1.6 과 그 뒤 문단의 원 ∂Δ_r(p) 의 매개화 (p.56); Definition 3.1.9 (p.58); Exercise 3.1.11 (p.59); Definition 3.1.12 와 그 뒤 문단 (p.60); 3.2절 Exercise 3.2.18 (p.68); 4.1절 The logarithm and the winding number, Definition 4.1.1 뒤 문단 (p.94); 5.3절 Residue theorem, Example 5.3.6 (pp.133–134), Exercise 5.3.6 (p.135); 10.1절 Exercise 10.1.4 (p.223)"
    checked: original
    note: "출처 Definition 3.1.1(p.52)은 경로(path)를 조각마다 연속미분가능하고 도함수와 그 한쪽 극한이 0 이 아닌 연속함수(piecewise-C¹ path)로 정의하고, 각주에서 도함수가 0 이 아니기를 요구하지 않는 저자도 있다고 적는다. 이 사이트의 C¹ 경로는 γ′ ≠ 0 을 요구하지 않는다(path-in-the-complex-plane). 원호 경로는 |γ′| = r 이므로 어느 쪽의 정의로도 경로이다. 출처의 본문에서 낱말 arc 는 Definition 3.1.12 뒤 문단(p.60), Exercise 5.3.6 의 힌트(p.135), Exercise 10.1.4(p.223)에 나오고, 위쪽 반원은 Exercise 3.2.18(p.68, 단위원의 위쪽 반원을 1 에서 −1 로)과 Example 5.3.6(pp.133–134, 반원은 p.134 의 반지름 r > 1 인 re^{it}, t ∈ [0, π])에 나온다. 예시 '반지름 1 인 원의 위쪽 반원'의 경로는 Exercise 3.2.18 의 경로와 같은 대상이다. 출처는 원 ∂Δ_r(p) 를 [0, 2π] 위의 p + re^{it} 로 매개화한다(p.56). 출처 Definition 3.1.12 뒤 문단(p.60)은 경로를 'segments and arcs' 로 만든다고 적지만 원호에 기호나 정의를 따로 두지 않는다. (4)는 출처 Exercise 3.1.11(p.59, [a, b] 와 [b, c] 위의 두 경로를 이어 [a, c] 위의 경로 하나로 만들면 그 적분이 두 경로의 적분의 합과 같다)을 원호 하나를 둘로 나누는 쪽에서 본 것이다. 반례 '상이 같아도 길이가 다른 두 원호'의 γ_{0,1}^{[0,4π]} 는 출처 Exercise 3.1.12(p.59, 단위원을 n 번 도는 [0, 2π] 위의 e^{int})와 Definition 4.1.1 뒤 문단(p.94, e^{2it} 를 따른 1/z 의 적분이 감는 수 2 를 준다)의 두 바퀴 도는 경로와 상과 적분값이 같다. 매개화하는 구간은 다르다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절의 경로의 예, source/sec_topologyintro.ptx:279–296; 4장 연습문제 가운데 z^i 의 적분, source/exercises-chap4.ptx:528–557; Taking Cauchy's Formulas to the Limit 절, source/sec_cauchytothelimit.ptx:263; 5장 연습문제, source/exercises-chap5.ptx:419; 3장 연습문제, source/exercises-chap3.ptx:1095–1101"
    checked: original
    note: "출처의 경로의 예(sec_topologyintro.ptx:279–296)에 −2 + 2e^{it}, π/2 ≤ t ≤ 2π 인 경로가 있다. 중심 −2, 반지름 2 인 원호 경로이다. 4장 연습문제(exercises-chap4.ptx:528–557)는 [−π/2, π/2] 위의 e^{it} 와 [π/2, 3π/2] 위의 e^{it} 를 따른 z^i 의 적분을 계산하게 한다. 두 경로는 중심 0, 반지름 1 인 원호 경로이다. 출처는 'circular arc' 라는 말을 반원 경로의 예(sec_cauchytothelimit.ptx:263)와 5장 연습문제(exercises-chap5.ptx:419)와 3장 연습문제(exercises-chap3.ptx:1099, 2 에서 2i 로 가는 원호)에서 쓴다. 확인 질문 '중심이 1 이고 반지름이 2 이며 각이 0 에서 π/2 까지인 원호 경로의 끝점과 길이는?'은 이 연습문제의 원호(중심 0, 반지름 2, 2 에서 2i 까지)와 각의 범위가 같고 중심이 다르다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
함수는 [[function]], 상은 [[image-and-preimage]], 닫힌구간은 [[interval]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. C¹ 경로, 시작점, 끝점, 상, 원 경로 $\gamma_{a,r}$, 경로열과 그 상은 [[path-in-the-complex-plane|경로]]의 것이고, "상 위에서 연속"과 경로 적분, 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이며, 경로의 길이 $\ell$은 [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]의 것이다.

**원호 경로.** $a$를 복소수, $r$을 양의 실수, $\alpha$, $\beta$를 $\alpha < \beta$인 실수라 하자. $[\alpha, \beta]$의 원소 $t$에서의 값이
$$
\gamma_{a,r}^{[\alpha,\beta]}(t) = a + r \exp(it)
$$
인 함수 $\gamma_{a,r}^{[\alpha,\beta]} : [\alpha, \beta] \to \mathbb{C}$를 중심이 $a$이고 반지름이 $r$이며 각이 $\alpha$에서 $\beta$까지인 **원호 경로**(circular arc path)라 한다. 원 경로 $\gamma_{a,r}$와 같은 식이고 정의역만 다르다.

다음이 성립한다. 아래에서 $a$는 복소수, $r$은 양의 실수, $\alpha$, $\beta$는 $\alpha < \beta$인 실수이다.

1. (경로) $\gamma_{a,r}^{[\alpha,\beta]}$는 $[\alpha, \beta]$ 위의 C¹ 경로이고, $[\alpha, \beta]$의 모든 $t$에서 그 도함수의 값은 $i r \exp(it)$이며 그 절댓값은 $r$이다. 시작점은 $a + r \exp(i\alpha)$, 끝점은 $a + r \exp(i\beta)$이다. 상의 모든 점 $z$에서 $|z - a| = r$이다.
2. (원 경로) $\gamma_{a,r}^{[0,2\pi]} = \gamma_{a,r}$이다.
3. (길이) $\ell\bigl(\gamma_{a,r}^{[\alpha,\beta]}\bigr) = r(\beta - \alpha)$이다.
4. (원호를 둘로 나누기) $\alpha < \theta < \beta$인 실수 $\theta$에 대하여 $(\gamma_{a,r}^{[\alpha,\theta]}, \gamma_{a,r}^{[\theta,\beta]})$는 경로열이고, 두 원호 경로의 상은 $\gamma_{a,r}^{[\alpha,\beta]}$의 상의 부분집합이다. $K$를 $\gamma_{a,r}^{[\alpha,\beta]}$의 상이라 하고 $K \subseteq S \subseteq \mathbb{C}$이며 $f : S \to \mathbb{C}$가 $K$ 위에서 연속이면, $f$는 두 원호 경로의 상 위에서도 연속이고
   $$
   \int_{\gamma_{a,r}^{[\alpha,\beta]}} f = \int_{\gamma_{a,r}^{[\alpha,\theta]}} f + \int_{\gamma_{a,r}^{[\theta,\beta]}} f
   $$
   이다.
5. (각의 차로 누르기) 모든 실수 $s$, $t$에서
   $$
   |\exp(it) - \exp(is)| \le |t - s|
   $$
   이고, 따라서 $\bigl|(a + r \exp(it)) - (a + r \exp(is))\bigr| \le r|t - s|$이다.
:::

:::english
**Circular arc path.** Let $a$ be a complex number, $r$ a positive real number, and $\alpha$, $\beta$ real numbers with $\alpha < \beta$. The function $\gamma_{a,r}^{[\alpha,\beta]} : [\alpha, \beta] \to \mathbb{C}$ whose value at $t \in [\alpha, \beta]$ is
$$
\gamma_{a,r}^{[\alpha,\beta]}(t) = a + r \exp(it)
$$
is called the **circular arc path** with center $a$, radius $r$, and angles from $\alpha$ to $\beta$. It is given by the same formula as the circle path $\gamma_{a,r}$; only the domain differs.

The following hold. Below, $a$ is a complex number, $r$ a positive real number, and $\alpha$, $\beta$ real numbers with $\alpha < \beta$.

1. (Path) $\gamma_{a,r}^{[\alpha,\beta]}$ is a C¹ path on $[\alpha, \beta]$; at every $t \in [\alpha, \beta]$ the value of its derivative is $i r \exp(it)$, whose modulus is $r$. Its initial point is $a + r \exp(i\alpha)$ and its terminal point is $a + r \exp(i\beta)$. Every point $z$ of its image satisfies $|z - a| = r$.
2. (Circle path) $\gamma_{a,r}^{[0,2\pi]} = \gamma_{a,r}$.
3. (Length) $\ell\bigl(\gamma_{a,r}^{[\alpha,\beta]}\bigr) = r(\beta - \alpha)$.
4. (Splitting an arc in two) For a real number $\theta$ with $\alpha < \theta < \beta$, $(\gamma_{a,r}^{[\alpha,\theta]}, \gamma_{a,r}^{[\theta,\beta]})$ is a chain of paths, and the images of the two arc paths are subsets of the image of $\gamma_{a,r}^{[\alpha,\beta]}$. Let $K$ be the image of $\gamma_{a,r}^{[\alpha,\beta]}$, let $K \subseteq S \subseteq \mathbb{C}$, and let $f : S \to \mathbb{C}$ be continuous on $K$. Then $f$ is continuous on the images of the two arc paths and
   $$
   \int_{\gamma_{a,r}^{[\alpha,\beta]}} f = \int_{\gamma_{a,r}^{[\alpha,\theta]}} f + \int_{\gamma_{a,r}^{[\theta,\beta]}} f.
   $$
5. (Bound by the difference of angles) For all real numbers $s$, $t$,
   $$
   |\exp(it) - \exp(is)| \le |t - s|,
   $$
   and therefore $\bigl|(a + r \exp(it)) - (a + r \exp(is))\bigr| \le r|t - s|$.
:::

## 직관

원 경로 $\gamma_{a,r}$는 각 $t$를 $0$에서 $2\pi$까지 움직이며 원을 한 바퀴 돕니다. 원호 경로는 같은 식으로 각을 $\alpha$에서 $\beta$까지만 움직입니다. $\beta - \alpha$가 $2\pi$보다 작으면 원의 일부만 지나고, $2\pi$보다 크면 원을 한 바퀴 넘게 돕니다. 길이 $r(\beta - \alpha)$는 이렇게 지나간 각에 반지름을 곱한 것이고, 한 바퀴를 넘게 돌면 같은 점을 두 번 지난 만큼도 셉니다.

(4)는 각의 구간 $[\alpha, \beta]$를 $\theta$에서 끊으면 원호도 그 점에서 끊긴다는 것입니다. 경로 적분은 정의역의 구간 위의 적분이므로, 구간을 끊어 적분을 더하는 성질이 그대로 원호 위의 적분을 더하는 성질이 됩니다.

(5)는 원 위의 두 점 사이의 직선 거리(현의 길이)가 그 둘 사이를 원을 따라 가는 길이(호의 길이)보다 길지 않다는 것입니다. 반지름이 $1$인 원에서 각 $s$에서 $t$까지의 호의 길이는 $|t - s|$이고, 경로의 길이는 시작점과 끝점 사이의 거리 이상이므로 이 부등식이 나옵니다. [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)는 $|t - s| \le 1/2$일 때 배율 $2$로 같은 꼴의 부등식을 주었는데, (5)는 $|t - s|$에 제한이 없고 배율이 $1$입니다.

## 증명

:::idea
(1)–(3)은 원 경로에 대해 한 계산을 정의역만 바꿔 되풀이한 것이다. (4)는 경로 적분의 피적분함수가 세 원호에서 같은 함수의 제한이라는 것과 방향 있는 적분의 세 점 쪼개기이다. (5)는 반지름 $1$인 원호의 길이 (3)과 "경로의 길이는 시작점과 끝점 사이의 거리 이상"을 함께 쓴 것이다.
:::

:::hint
(4)에서 $t$에서의 값이 $f(a + r\exp(it))\,ir\exp(it)$인 함수 $g : [\alpha, \beta] \to \mathbb{C}$를 하나 정해 두면, 세 경로 적분은 모두 $g$를 $[\alpha, \beta]$, $[\alpha, \theta]$, $[\theta, \beta]$에서 적분한 것이다.
:::

:::proof
아래에서 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]을 "미분", [[integral-of-complex-valued-function|복소수값 함수의 적분]]을 "적분 성질", [[path-in-the-complex-plane|경로]]를 "경로", [[path-integral|경로 적분]]을 "경로 적분", [[length-of-path-and-ml-inequality|경로의 길이와 ML 부등식]]을 "길이"로 줄여 쓴다. $\gamma = \gamma_{a,r}^{[\alpha,\beta]}$로 둔다.

**1의 증명.** 미분의 (9)를 $I = [\alpha, \beta]$로 쓰면 $t$에서의 값이 $a + r\exp(it)$인 함수 $[\alpha, \beta] \to \mathbb{C}$는 연속미분가능하고 그 도함수의 $t$에서의 값은 $ir\exp(it)$이다. 따라서 경로의 정의에 의해 $\gamma$는 $[\alpha, \beta]$ 위의 C¹ 경로이다. [[unit-circle-parametrization|단위원의 매개화]]의 (2)에 의해 $|\exp(it)| = 1$이고, [[modulus-of-complex-number]]의 (3)과 (5)에 의해 $|ir\exp(it)| = |i|\,|r|\,|\exp(it)| = 1 \cdot r \cdot 1 = r$이다. 시작점은 $\gamma(\alpha) = a + r\exp(i\alpha)$, 끝점은 $\gamma(\beta) = a + r\exp(i\beta)$이다. 상의 점 $z$는 어떤 $t \in [\alpha, \beta]$에서 $z = a + r\exp(it)$이므로 같은 번호들에 의해 $|z - a| = |r\exp(it)| = r$이다.

**2의 증명.** 두 함수 $\gamma_{a,r}^{[0,2\pi]}$와 $\gamma_{a,r}$는 정의역이 $[0, 2\pi]$로 같고 공역이 $\mathbb{C}$로 같으며, 경로의 (3)에 의해 $[0, 2\pi]$의 모든 $t$에서 값이 $a + r\exp(it)$로 같다. [[function]]의 함수의 같음에 의해 두 함수는 같다.

**3의 증명.** (1)에 의해 $[\alpha, \beta]$의 모든 $t$에서 $|\gamma'(t)| = r$이므로, 길이의 정의와 [[riemann-integral]]의 (5)(상수함수의 적분)에 의해 $\ell(\gamma) = \int_\alpha^\beta |\gamma'(t)|\,dt = r(\beta - \alpha)$이다.

**4의 증명.** $\gamma_1 = \gamma_{a,r}^{[\alpha,\theta]}$, $\gamma_2 = \gamma_{a,r}^{[\theta,\beta]}$로 두자. (1)에 의해 둘은 C¹ 경로이고, $\gamma_1$의 끝점과 $\gamma_2$의 시작점은 모두 $a + r\exp(i\theta)$이므로 $(\gamma_1, \gamma_2)$는 경로열이다. $[\alpha, \theta]$와 $[\theta, \beta]$는 $[\alpha, \beta]$의 부분집합이고 세 함수의 값은 같은 식이므로, $\gamma_1$과 $\gamma_2$의 상은 $K$의 부분집합이다. 이 두 상을 $K_1$, $K_2$라 하자. $f|_K$가 연속이고 $f|_{K_1} = (f|_K)|_{K_1}$이므로 [[subspace-and-continuity]]의 (2)에 의해 $f|_{K_1}$은 연속이다. 곧 $f$는 $K_1$ 위에서 연속이고, 같은 까닭으로 $K_2$ 위에서도 연속이다.

$t$에서의 값이 $f(a + r\exp(it))\,ir\exp(it)$인 함수 $g : [\alpha, \beta] \to \mathbb{C}$를 생각하자. (1)과 경로 적분의 정의에 의해 $g$는 $t$에서의 값이 $f(\gamma(t))\gamma'(t)$인 함수이므로 연속이고 적분가능하며, $\int_\gamma f = \int_\alpha^\beta g$이다. 마찬가지로 $\int_{\gamma_1} f$는 $t$에서의 값이 $f(\gamma_1(t))\gamma_1'(t)$인 함수 $g_1 : [\alpha, \theta] \to \mathbb{C}$의 적분이고, $[\alpha, \theta]$의 모든 $t$에서 $g_1(t) = g(t)$이다. 적분 성질 (4)의 (iii)을 $I = [\alpha, \beta]$, $[a, b] = [\alpha, \beta]$, 세 점 $\alpha$, $\theta$, $\beta$로 쓰면 $g$는 그 가운데 어느 두 점 사이에서도 적분가능하고
$$
\int_\alpha^\beta g = \int_\alpha^\theta g + \int_\theta^\beta g
$$
이다. 적분 성질 (6)을 $g$와 $g_1$에 쓰면 $\int_\alpha^\theta g = \int_\alpha^\theta g_1$이고, 적분 성질 (4)의 (i)에 의해 $\alpha < \theta$이므로 이것은 $g_1$의 $[\alpha, \theta]$ 위의 적분, 곧 $\int_{\gamma_1} f$이다. 같은 방법으로 $\int_\theta^\beta g = \int_{\gamma_2} f$이고, 같은 번호 (4)의 (i)에 의해 $\int_\alpha^\beta g$는 $g$의 $[\alpha, \beta]$ 위의 적분, 곧 $\int_\gamma f$이다. 셋을 모으면 결론을 얻는다.

**5의 증명.** $s = t$이면 양변이 모두 $0$이다. $s < t$라 하자. (1)과 (3)을 $\gamma_{0,1}^{[s,t]}$에 쓰면 그 시작점은 $\exp(is)$, 끝점은 $\exp(it)$이고 길이는 $t - s$이다. 길이의 (1)에 의해 끝점과 시작점의 차의 절댓값은 길이 이하이므로 $|\exp(it) - \exp(is)| \le t - s = |t - s|$이다. $t < s$이면 $s$와 $t$를 바꾼 경우에서 $|\exp(is) - \exp(it)| \le s - t$이고, 절댓값의 (2)에서 $|-w| = |w|$이므로 결론이 같다. 끝으로 $(a + r\exp(it)) - (a + r\exp(is)) = r(\exp(it) - \exp(is))$이므로 절댓값의 (3)과 (5)에 의해 그 절댓값은 $r|\exp(it) - \exp(is)| \le r|t - s|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[반지름 1 인 원의 위쪽 반원]
$\gamma_{0,1}^{[0,\pi]}$는 시작점이 $\exp(0) = 1$, 끝점이 $\exp(i\pi) = -1$인 원호 경로입니다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). 길이는 (3)에 의해 $\pi$입니다. $f(z) = z$에 대해 경로 적분을 직접 계산하면
$$
\begin{aligned}
&\int_{\gamma_{0,1}^{[0,\pi]}} z\,dz \\
&\quad = \int_0^\pi \exp(it)\, i\exp(it)\,dt \\
&\quad = \int_0^\pi i\exp(2it)\,dt
\end{aligned}
$$
이고, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $t$에서의 값이 $\exp(2it)/2$인 함수의 도함수가 $i\exp(2it)$이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]에 의해 이 값은 $(\exp(2\pi i) - \exp(0))/2 = 0$입니다.
:::

:::example[한 바퀴를 넘게 도는 원호]
$\gamma_{0,1}^{[0,3\pi]}$는 시작점이 $1$, 끝점이 $\exp(3\pi i) = -1$이고 길이가 $3\pi$입니다. 상은 단위원 전체입니다. (4)를 $\theta = 2\pi$로 쓰면 $\int_{\gamma_{0,1}^{[0,3\pi]}} z^{-1}\,dz$는 $\int_{\gamma_{0,1}^{[0,2\pi]}} z^{-1}\,dz = 2\pi i$([[integrals-over-circles|원 위의 적분]]의 (1))와 $\int_{\gamma_{0,1}^{[2\pi,3\pi]}} z^{-1}\,dz$의 합입니다. 뒤의 것은 피적분함수가 $t$에서 $\exp(-it)\,i\exp(it) = i$이므로 $\pi i$입니다. 합은 $3\pi i$이고, 각이 움직인 양 $3\pi$에 $i$를 곱한 것입니다.
:::

:::counterexample[상이 같아도 길이가 다른 두 원호]
$\gamma_{0,1}^{[0,2\pi]}$와 $\gamma_{0,1}^{[0,4\pi]}$는 상이 모두 단위원 전체이지만 길이는 (3)에 의해 $2\pi$와 $4\pi$입니다. 원호 경로의 길이는 함수에 정한 수이고 상인 점의 집합에 정한 수가 아니므로, 상만으로는 길이가 정해지지 않습니다. 경로 적분도 마찬가지로 $\int z^{-1}\,dz$가 각각 $2\pi i$와 $4\pi i$입니다((4)를 $\theta = 2\pi$로 쓰고 $[2\pi, 4\pi]$ 쪽은 위 예와 같이 계산합니다).
:::

## 확인 질문

:::check[중심이 1 이고 반지름이 2 이며 각이 0 에서 π/2 까지인 원호 경로의 끝점과 길이는?]
끝점은 $1 + 2\exp(i\pi/2) = 1 + 2i$이고([[definition-of-pi|원주율]]의 (3)의 (ii)), 길이는 (3)에 의해 $2 \cdot \pi/2 = \pi$입니다.
:::

:::check[|exp(i·3) − exp(i·0)| 은 3 이하인가? 2 이하인가?]
(5)에 의해 $3$ 이하입니다. 또 삼각부등식과 $|\exp(i \cdot 3)| = |\exp(0)| = 1$에서 $2$ 이하이기도 합니다. (5)의 오른쪽 $|t - s|$는 각이 크게 차이 나면 현의 길이보다 훨씬 클 수 있습니다.
:::
