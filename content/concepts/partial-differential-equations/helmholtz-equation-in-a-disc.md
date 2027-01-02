---
title: 원판의 헬름홀츠 방정식
title_en: The Helmholtz Equation in a Disc
aliases: [원판 위의 헬름홀츠 방정식, 고리의 헬름홀츠 방정식, Helmholtz equation in a disk, Helmholtz equation in an annulus]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35C10", "33C10"]
level: grad
summary: 원판의 경계값을 푸리에 급수로 펼치고 항마다 베셀 함수의 비를 곱하면 헬름홀츠 방정식의 해가 된다. 비의 분모가 0 이 되는 파수에서는 해가 없거나 하나가 아니다. 고리에서는 둘째 베셀 함수까지 써서 같은 방법으로 푼다.
requires: [separation-for-the-helmholtz-equation, interior-helmholtz-problem-and-resonance, analyticity-of-helmholtz-solutions, bessel-function, zeros-of-bessel-functions, hankel-functions, uniqueness-of-fourier-coefficients, dirichlet-eigenvalues-of-a-bounded-open-set, regularity-up-to-the-boundary, spherical-mean-in-rn, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, weierstrass-m-test]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장, Eigenvalue Problems for the Laplacian Operator 절의 Eigenvalue Problem in a Disk 소절, laplace.tex:5897–6063; Cylindrical and Spherical Coordinates 소절의 예, laplace.tex:5496–5570; Wave Equation in Rⁿ 장, Polar, Cylindrical and Spherical Coordinates 소절, wave_equ_Rn.tex:1446–1623"
    checked: original
    note: "원판에서 경계값이 0 인 라플라시안의 고윳값 문제를 극좌표의 변수분리로 풀어 베셀 함수와 그 영점을 얻는다. 둘째 위치는 k = 0 인 방정식을 두 구면 사이에서 경계값을 주고 푸는 것으로, 안이 비어 있어 반지름의 두 해를 모두 쓴다는 (3)과 같은 발상이다. 셋째 위치는 테가 고정된 둥근 막의 파동방정식을 중심에 대해 대칭인 경우에 풀어, 파수가 J₀ 의 영점을 반지름으로 나눈 것이라고 적는다. 예시 '테를 조금 흔들면 가운데가 크게 떨린다'의 공명인 파수와 같은 대상이다. 경계값이 주어진 문제의 급수해와 그 수렴, 풀리지 않는 조건, k > 0 인 고리의 경우는 이 사이트에서 적고 증명했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $2$이고 $k > 0$이다. 점을 $x = (r\cos\varphi, r\sin\varphi)$로 쓴다. $\operatorname{J}_m$은 [[bessel-function|베셀 함수]]이고 $j_{m,q}$는 $\operatorname{J}_m$의 $q$번째 양의 [[zeros-of-bessel-functions|영점]], $\operatorname{Y}_m$은 [[hankel-functions|한켈 함수]]의 허수부이다. 열린집합 $\Omega$와 연속함수 $g : \partial\Omega \to \mathbb{C}$에 대하여, 경계값이 $g$인 **해**란 $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$이고 $\partial\Omega$에서 $u = g$인 $u : \overline{\Omega} \to \mathbb{C}$이다.

다음이 성립한다.

1. (**원판**) $R > 0$, $\Omega = B(0, R)$이고 $g : \partial\Omega \to \mathbb{C}$가 연속이며, 정수 $m$마다
   $$
   \begin{aligned}
   g_m &= \frac{1}{2\pi}\int_0^{2\pi} g(R\cos\varphi, R\sin\varphi) \\
   &\qquad \cdot e^{-im\varphi}\,d\varphi
   \end{aligned}
   $$
   로 둘 때 $\sum_{m \in \mathbb{Z}}|g_m| < \infty$라 하자.
   - (i) $g_m \ne 0$인 모든 $m$에서 $\operatorname{J}_m(kR) \ne 0$이면
     $$
     \begin{aligned}
     u(x) &= \sum_{m : g_m \ne 0} g_m \\
     &\qquad \cdot \frac{\operatorname{J}_m(kr)}{\operatorname{J}_m(kR)}\,e^{im\varphi}
     \end{aligned}
     $$
     는 경계값이 $g$인 해이고, 급수는 $\overline{\Omega}$에서 고르게 절대수렴한다.
   - (ii) $\operatorname{J}_m(kR) = 0$이고 $g_m \ne 0$인 $m$이 있으면 경계값이 $g$인 해는 없다.
   - (iii) 해가 있으면, 그것이 하나뿐인 것은 정확히 모든 $m$에서 $\operatorname{J}_m(kR) \ne 0$일 때이다.
2. (한 모드) $R = 1$이고 $g = \cos\varphi$이면, $\operatorname{J}_1(k) \ne 0$일 때 $\frac{\operatorname{J}_1(kr)}{\operatorname{J}_1(k)}\cos\varphi$가 해이고, $k = j_{1,q}$이면 해가 없다.
3. (**고리**) $0 < a < b$, $\Omega = \{x : a < \lVert x \rVert < b\}$이고 $m$이 정수일 때
   $$
   \begin{aligned}
   D_m(r) &= \operatorname{J}_{|m|}(kr)\operatorname{Y}_{|m|}(ka) \\
   &\quad - \operatorname{J}_{|m|}(ka)\operatorname{Y}_{|m|}(kr)
   \end{aligned}
   $$
   라 하자.
   - (i) $\lVert x \rVert = a$에서 $0$, $\lVert x \rVert = b$에서 $e^{im\varphi}$인 해가 있는 것은 정확히 $D_m(b) \ne 0$일 때이고, 그때 $\frac{D_m(r)}{D_m(b)}e^{im\varphi}$가 해이다.
   - (ii) $k^2$이 고리의 디리클레 고윳값인 것은 정확히 $D_m(b) = 0$인 $0$ 이상인 정수 $m$이 있을 때이다.
:::

:::english
The space dimension is $2$, $k > 0$ and $x = (r\cos\varphi, r\sin\varphi)$. $\operatorname{J}_m$ is the Bessel function, $j_{m,q}$ its $q$-th positive zero and $\operatorname{Y}_m$ the imaginary part of the Hankel function. For an open set $\Omega$ and continuous $g : \partial\Omega \to \mathbb{C}$, a **solution** with boundary values $g$ is a $u : \overline{\Omega} \to \mathbb{C}$, continuous on $\overline{\Omega}$ and twice continuously differentiable in $\Omega$, with $\operatorname{lap} u + k^2u = 0$ in $\Omega$ and $u = g$ on $\partial\Omega$.

1. (**Disc**) Let $R > 0$, $\Omega = B(0, R)$, let $g$ be continuous on $\partial\Omega$ with Fourier coefficients $g_m = \frac{1}{2\pi}\int_0^{2\pi}g(R\cos\varphi, R\sin\varphi)e^{-im\varphi}\,d\varphi$ and $\sum_{m \in \mathbb{Z}}|g_m| < \infty$. (i) If $\operatorname{J}_m(kR) \ne 0$ whenever $g_m \ne 0$, then $u(x) = \sum_{m : g_m \ne 0}g_m\frac{\operatorname{J}_m(kr)}{\operatorname{J}_m(kR)}e^{im\varphi}$ is a solution with boundary values $g$, and the series converges absolutely and uniformly on $\overline{\Omega}$. (ii) If $\operatorname{J}_m(kR) = 0$ and $g_m \ne 0$ for some $m$, there is no solution with boundary values $g$. (iii) If there is a solution, it is the only one exactly when $\operatorname{J}_m(kR) \ne 0$ for all $m$.
2. (One mode) For $R = 1$ and $g = \cos\varphi$, $\frac{\operatorname{J}_1(kr)}{\operatorname{J}_1(k)}\cos\varphi$ is a solution if $\operatorname{J}_1(k) \ne 0$, and there is none if $k = j_{1,q}$.
3. (**Annulus**) Let $0 < a < b$, $\Omega = \{x : a < \lVert x \rVert < b\}$, $m$ an integer and $D_m(r) = \operatorname{J}_{|m|}(kr)\operatorname{Y}_{|m|}(ka) - \operatorname{J}_{|m|}(ka)\operatorname{Y}_{|m|}(kr)$. (i) A solution equal to $0$ for $\lVert x \rVert = a$ and to $e^{im\varphi}$ for $\lVert x \rVert = b$ exists exactly when $D_m(b) \ne 0$, and then $\frac{D_m(r)}{D_m(b)}e^{im\varphi}$ is one. (ii) $k^2$ is a Dirichlet eigenvalue of the annulus exactly when $D_m(b) = 0$ for some integer $m \ge 0$.
:::

## 직관

둥근 북의 테를 정해진 모양으로 흔든다고 합시다. 테의 모양을 $e^{im\varphi}$로 나누면, $m$번째 모양은 안쪽으로 들어가면서 $\operatorname{J}_m(kr)$의 비율로 커지거나 작아집니다. $k = 0$이면 이 비율이 $(r/R)^{|m|}$이어서 안쪽이 테보다 크게 떨리는 일이 없습니다. $k > 0$이면 낮은 번호의 모양은 안쪽에서 더 크게 떨릴 수 있습니다. 안쪽에서 만나는 물결이 겹치기 때문입니다.

테에서의 $\operatorname{J}_m(kR)$가 $0$이면 그 모양은 안에서 아무리 크게 떨려도 테에서는 $0$입니다. 거꾸로 말해 테를 그 모양으로 흔들 방법이 없습니다. 이런 파수가 원형 북이 저절로 내는 음입니다.

고리에서는 가운데가 비어 있으므로 원점에서 한없이 커지는 $\operatorname{Y}_m$도 쓸 수 있습니다. 미지수가 둘이 되는 대신 조건도 안쪽 원과 바깥쪽 원의 두 개가 됩니다.

## 증명

:::idea
변수분리에서 증명한 것, 곧 각 성분이 $\operatorname{J}_m(kr)$의 상수배라는 것과 번호가 큰 항의 어림을 모으면 (1)이 된다. 고리에서는 $\operatorname{J}_m$과 $\operatorname{Y}_m$으로 그린 항등식을 두 번 써서 성분이 두 함수의 일차결합임을 보인다.
:::

:::hint
(1)의 (ii)에서 해가 있다고 하고, 반지름이 $r$인 원 위에서 $m$번째 푸리에 계수를 구한 뒤 $r$를 $R$로 보내라.
:::

:::proof
**1의 증명.** $\operatorname{J}_{-m} = (-1)^m\operatorname{J}_m$이므로 비 $\operatorname{J}_m(kr)/\operatorname{J}_m(kR)$는 $|m|$으로 정해진다.

(i) [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (5)에 의해 $|m| + 1 \ge (kR)^2$이면 $0 \le r \le R$에서 이 비의 절댓값은 $2$ 이하이다. 나머지 $m$은 유한 개이고 그때 비는 연속이어서 유계이다. 따라서 $\sum|g_m| < \infty$와 [[weierstrass-m-test|바이어슈트라스 판정법]]에 의해 급수는 $\overline{\Omega}$에서 고르게 절대수렴하고 합은 연속이다. 그 (1)의 (ii)에 의해 항은 모두 해이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 합은 $\Omega$에서 해이다. $r = R$에서 합은 $\sum g_me^{im\varphi}$이고, 이것은 $g$와 푸리에 계수가 같은 연속함수이므로 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $g$이다.

(ii) $u$가 해라 하자. 변수분리의 (4)의 (ii)에 의해 정수 $m$마다 복소수 $c_m$이 있어 $0 < r < R$에서 $u(r\cos\varphi, r\sin\varphi)$의 $m$번째 푸리에 계수는 $c_m\operatorname{J}_{|m|}(kr)$이다. $u$는 $\overline{\Omega}$에서 고르게 연속이므로 $r \to R$로 보내면
$$
c_m\operatorname{J}_{|m|}(kR) = g_m \qquad (*)
$$
이다. $\operatorname{J}_m(kR) = 0$이고 $g_m \ne 0$이면 모순이다.

(iii) 모든 $\operatorname{J}_m(kR) \ne 0$이면 $(*)$가 모든 $c_m$을 정하고, 푸리에 계수의 유일성에 의해 원마다 $u$가 정해지므로 해는 하나뿐이다. $\operatorname{J}_m(kR) = 0$인 $m$이 있으면 한 해에 $\operatorname{J}_m(kr)e^{im\varphi}$를 더한 것도 해이므로 하나뿐이지 않다.

**2의 증명.** $\cos\varphi = \frac12e^{i\varphi} + \frac12e^{-i\varphi}$이므로 $g_1 = g_{-1} = \frac12$이고 나머지는 $0$이다. (1)의 (i)과 (ii)를 쓴다.

**3의 증명.** $m \ge 0$이라 해도 된다. $m < 0$이면 켤레를 쓴다. $H(x) = (x_1 + ix_2)^m = r^me^{im\varphi}$는 실수부와 허수부가 $m$차 동차다항식이고 조화이다. $v$가 $\operatorname{J}_m(kr)$이거나 $\operatorname{Y}_m(kr)$이면 $v'' + \frac1rv' + \bigl(k^2 - \frac{m^2}{r^2}\bigr)v = 0$이므로 변수분리의 (6)에 의해 $v(r)e^{im\varphi}$는 $r > 0$에서 해이다. 그러므로 $D_m(r)e^{im\varphi}$는 고리에서 해이고 $r = a$에서 $0$이다.

(성분) $u$가 $\overline{\Omega}$에서 연속이고 고리에서 해라 하자. $h(r)$를 반지름이 $r$인 원에서 $u$의 $m$번째 푸리에 계수라 하면 $h$는 $[a, b]$에서 연속이다. $\beta$가 $\operatorname{J}_m$이거나 $\operatorname{Y}_m$일 때 $w = \beta(kr)e^{-im\varphi}$도 해이다. $a < r_1 < r_2 < b$에 대하여 고리 $\{r_1 < \lVert x \rVert < r_2\}$에 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)를 쓰고 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)과 (4), [[spherical-mean-in-rn|구면 위의 평균]]의 (4)와 (5)로 원 위의 적분을 푸리에 계수로 바꾸면
$$
r\bigl(\beta(kr)h'(r) - k\beta'(kr)h(r)\bigr)
$$
가 $r$에 따르지 않는 상수 $C_\beta$이다. $\beta = \operatorname{J}_m$의 식에 $\operatorname{Y}_m(kr)$를, $\beta = \operatorname{Y}_m$의 식에 $\operatorname{J}_m(kr)$를 곱해 빼면 $h'$이 없어지고
$$
\begin{aligned}
&kr\bigl(\operatorname{J}_m\operatorname{Y}_m' - \operatorname{J}_m'\operatorname{Y}_m\bigr)(kr)\,h(r) \\
&\quad = C_{\operatorname{J}}\operatorname{Y}_m(kr) - C_{\operatorname{Y}}\operatorname{J}_m(kr)
\end{aligned}
$$
이다. 한켈 함수의 (2)에 의해 왼쪽의 인수는 $\frac2\pi$이다. 곧 $h$는 $\operatorname{J}_m(kr)$와 $\operatorname{Y}_m(kr)$의 일차결합이다.

$h(a) = 0$이면 $h$는 $D_m$의 상수배이다. 실제로 $h = p\operatorname{J}_m(kr) + q\operatorname{Y}_m(kr)$라 하면 $p\operatorname{J}_m(ka) + q\operatorname{Y}_m(ka) = 0$이고, 같은 론스키안의 식에 의해 $\operatorname{J}_m(ka)$와 $\operatorname{Y}_m(ka)$가 모두 $0$일 수는 없으므로 $(p, q)$는 $(\operatorname{Y}_m(ka), -\operatorname{J}_m(ka))$의 상수배이다.

(i) $D_m(b) \ne 0$이면 적은 함수가 해이다. 거꾸로 해가 있으면 $h(a) = 0$, $h(b) = 1$이고 $h$는 $D_m$의 상수배이므로 $D_m(b) \ne 0$이다.

(ii) $D_m(b) = 0$이면 $D_m(r)e^{im\varphi}$는 $r > 0$에서 매끄럽고 고리의 경계에서 $0$인 해이며, $\operatorname{J}_m$과 $\operatorname{Y}_m$이 일차독립이고 $\operatorname{Y}_m(ka)$와 $\operatorname{J}_m(ka)$가 모두 $0$은 아니므로 $0$이 아니다. [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]의 (5)에 의해 $k^2$은 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이다. 거꾸로 $k^2$이 고윳값이면 고리의 경계가 매끄러우므로 [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (3)에 의해 경계까지 매끄럽고 경계에서 $0$인 고유함수 $e \ne 0$이 있다. $e$의 모든 푸리에 계수는 위에서 본 것처럼 $D_{|m|}$의 상수배이고 $r = b$에서 $0$이다. 모든 $D_m(b) \ne 0$이면 계수가 모두 $0$이므로 $e = 0$이 되어 모순이다.
:::

## 예시와 반례

:::example[테를 조금 흔들면 가운데가 크게 떨린다]
$R = 1$이고 $g = 1$이면 $g_0 = 1$뿐이므로 해는 $\operatorname{J}_0(kr)/\operatorname{J}_0(k)$이고 가운데의 값은 $1/\operatorname{J}_0(k)$입니다. $k = 2.4$이면 약 $398.8$입니다. $2.4$는 첫 영점 $j_{0,1} \approx 2.40483$에 아주 가깝기 때문입니다. $k = 2$이면 $1/\operatorname{J}_0(2) \approx 4.47$이고 $k = 1$이면 약 $1.31$입니다. $j_{0,1}^2$은 반지름이 $1$인 원판의 첫 디리클레 고윳값입니다.
:::

:::example[공명인 파수에서도 풀리는 경계값]
$R = 1$이고 $k = j_{0,1}$이면 $\operatorname{J}_0(k) = 0$이지만 $\operatorname{J}_1(k) \approx 0.519$입니다. 경계값이 $1$이면 해가 없고, 경계값이 $\cos\varphi$이면 $\frac{\operatorname{J}_1(kr)}{\operatorname{J}_1(k)}\cos\varphi$가 해입니다. 여기에 $\operatorname{J}_0(kr)$의 상수배를 더한 것도 해입니다. 둥근 북이 가운데를 중심으로 대칭인 음으로 울리는 진동수에서도, 좌우가 반대인 모양으로 테를 흔드는 것은 그 음을 건드리지 않습니다.
:::

:::example[고리의 첫 음]
$a = 1$, $b = 2$, $m = 0$에서 $D_0(2) = 0$인 가장 작은 $k$는 약 $3.1230$입니다. 너비가 $1$인 띠에서는 가장 작은 값이 $\pi \approx 3.1416$입니다. 고리를 잘라 편 것이 너비 $1$인 띠와 비슷하므로 두 값이 가깝습니다. $m = 1$이면 약 $3.1966$, $m = 2$이면 약 $3.4069$입니다. 둘레를 따라 물결치는 데에도 파수를 쓰므로 번호가 클수록 값이 커집니다.
:::

:::counterexample[고리에서 둘째 함수를 빼먹으면]
$a = 1$, $b = 2$, $m = 0$인 문제를 $c\operatorname{J}_0(kr)$만으로 풀려고 하면 $c\operatorname{J}_0(k) = 0$과 $c\operatorname{J}_0(2k) = 1$이 함께 성립해야 합니다. $\operatorname{J}_0(k) \ne 0$인 보통의 $k$에서는 $c = 0$이 되어 실패합니다. 원점이 영역에 없으면 원점에서 유계라는 조건도 없으므로 $\operatorname{Y}_0(kr)$를 버릴 까닭이 없습니다.
:::

## 확인 질문

:::check[g 가 연속이기만 하면 (1)의 급수를 쓸 수 있는가?]
(1)은 $\sum|g_m| < \infty$를 가정합니다. $g$가 $\varphi$에 대하여 연속미분가능하면 이 조건이 성립합니다. 연속이기만 한 $g$에서는 경계에서 급수가 수렴하지 않을 수 있습니다. 그래도 나누는 수가 $0$이 되지 않으면, $r < R$에서는 $(r/R)^{|m|}$ 때문에 급수가 수렴하고 안쪽에서 해가 됩니다. 경계값을 정말로 갖는지는 따로 보여야 합니다.
:::

:::check[k 를 0 으로 보내면 (1)의 식은 무엇이 되는가?]
$\operatorname{J}_m(x)$의 첫 항은 $\frac{1}{m!}\bigl(\frac x2\bigr)^m$이므로 비 $\operatorname{J}_m(kr)/\operatorname{J}_m(kR)$는 $(r/R)^{|m|}$로 갑니다. 이것은 원판의 라플라스 방정식의 급수해입니다. $k$가 $j_{0,1}/R$보다 작으면 공명이 하나도 없으므로 이 해까지 막힘없이 이어집니다.
:::
