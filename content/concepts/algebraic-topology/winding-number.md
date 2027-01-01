---
title: 감는 수
title_en: Winding Number
aliases: ["W(γ, a)", 연속 편각, 연속 로그, 점 둘레의 감는 수, winding number, index of a closed path, continuous argument, continuous logarithm]
kind: definition
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 복소평면의 닫힌 연속 경로 γ 와 그 위에 있지 않은 점 a 에 대하여, γ(t) − a 를 그 절댓값으로 나눈 원 위의 닫힌 연속 경로를 실직선으로 들어올렸을 때 끝점과 시작점의 차를 γ 의 a 둘레의 감는 수 W(γ, a) 라 한다. 이 수는 들어올림에 따르지 않는 정수이고, 연속으로 고른 편각의 변화를 2π 로 나눈 것과 같으며, γ − a 의 연속 로그의 변화를 2πi 로 나눈 것과도 같다. 원 위의 닫힌 연속 경로에서는 0 둘레의 감는 수가 들어올림 대응의 값이다.
requires: [set, function, function-composition, real-number-arithmetic, order-properties-of-reals, interval, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, complex-exponential-is-onto, polar-form, unit-circle-parametrization, continuity-of-complex-operations, complex-plane-as-metric-space, continuous-map, composition-of-continuous-maps, subspace-and-continuity, max-metric-and-product-topology, connected-subsets-of-reals, path-connected-subsets-of-reals, circle-from-interval, continuous-path, fundamental-group, covering-map, exponential-covering-of-circle, path-lifting, lifting-correspondence, fundamental-group-of-circle]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Lemma 4.5.3 과 그 증명 (p.110), Lemma 4.5.3 뒤 문단과 Definition 4.5.4 와 그 뒤 문단 (pp.110–111)"
    checked: original
    note: "출처 Lemma 4.5.3 은 연속 γ : [a, b] → ℂ 와 γ 위에 있지 않은 점 p, γ(a) − p 의 편각 θ₀ 에 대하여 θ(a) = θ₀ 이고 모든 t 에서 γ(t) − p = |γ(t) − p|e^{iθ(t)} 인 연속 θ : [a, b] → ℝ 가 있고 하나뿐이라고 진술한다. 이 항목의 (2)가 그것이다(정의역을 [0, 1] 로 둔다). 출처는 상을 원판 유한 개로 덮고 원판마다 log(z − p) 의 가지를 차례로 맞춰 고르는 것으로 θ 를 만들고, 유일성은 두 해의 차를 2π 로 나눈 것이 정수값 연속함수라는 것으로 보인다. 이 항목은 원판과 가지를 고르지 않고 e 를 통한 경로 들어올림으로 θ = 2πũ 를 얻는다. Definition 4.5.4 는 γ(a) = γ(b) 일 때 n(γ; p) = (θ(b) − θ(a))/2π 를 winding number 또는 index 라 하고, 그 뒤 문단은 두 편각의 차가 2π 의 정수배여서 이것이 정수라고 적는다. 이 항목의 정의는 같은 수를 들어올림의 끝점과 시작점의 차로 쓴 것이고((2)의 (i)), 기호는 n(γ; p) 대신 W(γ, a) 이다. Lemma 4.5.3 의 'Furthermore' 부분(조각마다 C¹ 인 γ 에서 적분과 θ 의 관계)은 이 항목이 다루지 않는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm and the winding number, 4.1.2 소절 Winding numbers, Definition 4.1.1 과 그 뒤 문단 (p.94), Proposition 4.1.2 와 증명 (pp.94–95)"
    checked: original
    note: "출처 Definition 4.1.1 은 순환 Γ 에 대하여 n(Γ; p) = (2πi)⁻¹ ∫_Γ (z − p)⁻¹ dz 로 감는 수를 먼저 정의하고, 그 뒤 문단은 t ∈ [0, 2π] 위의 e^{it}, e^{2it}, e^{−it} 의 0 둘레의 감는 수가 1, 2, −1 이라고 적는다. Proposition 4.1.2 의 증명은 log(z − p) 의 가지를 따라가며 그 변화가 2πi 의 정수배라는 것으로 정수임을 보이는데, 이것이 이 항목의 (3)과 같은 발상이다. 이 항목의 (3)은 γ − a 의 연속 로그가 주어졌을 때 그 변화가 2πiW(γ, a) 라는 것만 진술한다. 예시 '중심이 $1$이고 반지름이 $2$인 원을 두 바퀴 도는 연속 경로'는 그 문단의 e^{2it} 가 0 둘레를 두 번 돌아 감는 수가 2 라는 것과 같은 발상을 중심 1 에 옮긴 것이다."
status: reviewed
updated: 2027-01-01
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 편각과 $\arg z$는 [[polar-form|극형식]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\mathbb{C}$, $\mathbb{R}$, 그 부분집합의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]에서와 같다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$, 곧 $e(t) = \exp(2\pi i t)$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이며, $e$를 통한 들어올림과 $y_0$에서 시작하는 들어올림은 [[covering-map|피복 사상]]과 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 연속 경로와 그 상은 [[continuous-path]]의 것이고, 닫힌 연속 경로와 기본군은 [[fundamental-group]]의 것이며, 들어올림 대응 $\phi_0$은 [[fundamental-group-of-circle|원의 기본군]]의 것이다. $\mathbb{Z}$는 $\mathbb{R}$의 부분집합으로 본다.

아래에서 $\gamma : [0, 1] \to \mathbb{C}$는 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고, $a$는 $\gamma$의 상 $\gamma([0, 1])$에 들지 않는 복소수이다.

**원으로 옮긴 연속 경로.** $t \in [0, 1]$에서의 값이
$$
u_{\gamma,a}(t) = \frac{\gamma(t) - a}{|\gamma(t) - a|}
$$
인 함수 $u_{\gamma,a} : [0, 1] \to \mathbb{T}$를 둔다. 분모는 $\iota(|\gamma(t) - a|)$이고, $\gamma(t) \ne a$이므로 $0$이 아니다. 아래 (1)의 (i)이 이 값이 $\mathbb{T}$에 든다는 것을 말한다.

**감는 수.** 아래 (1)에 의해 $u_{\gamma,a}$의 $e$를 통한 들어올림이 있고, 들어올림 $\tilde u$를 어떻게 잡아도 $\tilde u(1) - \tilde u(0)$은 같은 정수이다. 이 정수를
$$
W(\gamma, a) = \tilde u(1) - \tilde u(0)
$$
으로 쓰고, $\gamma$의 $a$ 둘레의 **감는 수**(winding number)라 한다. 곧 실수 $w$가 $W(\gamma, a)$인 것은 정확히 $u_{\gamma,a}$의 $e$를 통한 모든 들어올림 $\tilde u$에서 $\tilde u(1) - \tilde u(0) = w$일 때이다. 기호 $u_{\gamma,a}$와 $W(\gamma, a)$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다. $\gamma(0) \ne \gamma(1)$이거나 $a$가 $\gamma$의 상에 들면 $W(\gamma, a)$를 정하지 않는다.

다음이 성립한다.

1. (잘 정의된다)
   - (i) $u_{\gamma,a}$의 값은 모두 $\mathbb{T}$에 들고, $u_{\gamma,a}$는 $u_{\gamma,a}(0)$에서의 $\mathbb{T}$의 닫힌 연속 경로이다.
   - (ii) $e(y_0) = u_{\gamma,a}(0)$인 실수 $y_0$이 있고, 그런 $y_0$마다 $y_0$에서 시작하는 $u_{\gamma,a}$의 들어올림이 있다.
   - (iii) $\tilde u_1$, $\tilde u_2$가 $u_{\gamma,a}$의 $e$를 통한 들어올림이면 정수 $k$가 있어 모든 $t \in [0, 1]$에서 $\tilde u_2(t) = \tilde u_1(t) + k$이고, 따라서 $\tilde u_2(1) - \tilde u_2(0) = \tilde u_1(1) - \tilde u_1(0)$이다.
   - (iv) $\tilde u$가 $u_{\gamma,a}$의 들어올림이면 $\tilde u(1) - \tilde u(0)$은 정수이다.
2. (연속 편각)
   - (i) $\theta : [0, 1] \to \mathbb{R}$가 연속이고 모든 $t \in [0, 1]$에서 $\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))$,
     곧 $\theta(t) \in \arg(\gamma(t) - a)$이면, $t$에서의 값이 $\theta(t)/(2\pi)$인 함수는 $u_{\gamma,a}$의 들어올림이고
     $$
     W(\gamma, a) = \frac{\theta(1) - \theta(0)}{2\pi}
     $$
     이다.
   - (ii) $\tilde u$가 $u_{\gamma,a}$의 들어올림이면 $t$에서의 값이 $2\pi\tilde u(t)$인 함수는 (i)의 조건을 만족하는 연속함수이다. 따라서 그런 $\theta$가 있다.
   - (iii) $\theta_0 \in \arg(\gamma(0) - a)$이면 (i)의 조건을 만족하는 연속함수 $\theta$로서 $\theta(0) = \theta_0$인 것이 정확히 하나 있다.
3. (연속 로그) $L : [0, 1] \to \mathbb{C}$가 연속이고 모든 $t \in [0, 1]$에서 $\exp(L(t)) = \gamma(t) - a$이면, $t$에서의 값이 $\operatorname{Im} L(t)$인 함수는 (2)의 (i)의 조건을 만족하고
   $$
   L(1) - L(0) = 2\pi i\, W(\gamma, a)
   $$
   이다.
4. (원 위의 닫힌 연속 경로) $\gamma$의 값이 모두 $\mathbb{T}$에 들면 $0$은 $\gamma$의 상에 들지 않고 $u_{\gamma,0} = \gamma$이다. 따라서 $\tilde\gamma$가 $e$를 통한 $\gamma$의 들어올림이면 $W(\gamma, 0) = \tilde\gamma(1) - \tilde\gamma(0)$이다. 특히 $\gamma(0) = 1$이면 $\gamma$는 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $W(\gamma, 0) = \phi_0([\gamma])$이다.
5. (다른 닫힌구간 위의 함수) 이 번호에서는 위의 $\gamma$ 대신 다음 $\varphi$를 쓴다. $\alpha < \beta$인 실수 $\alpha$, $\beta$와 연속함수 $\varphi : [\alpha, \beta] \to \mathbb{C}$가 $\varphi(\alpha) = \varphi(\beta)$이고 $a \notin \varphi([\alpha, \beta])$를 만족한다고 하자. $t \in [0, 1]$에서의 값이 $\varphi(\alpha + t(\beta - \alpha))$인 함수 $\hat\varphi$는 $\hat\varphi(0) = \hat\varphi(1)$인 $\mathbb{C}$의 연속 경로이고 그 상은 $\varphi([\alpha, \beta])$이므로 $W(\hat\varphi, a)$가 정해진다. $L : [\alpha, \beta] \to \mathbb{C}$가 연속이고 모든 $t \in [\alpha, \beta]$에서 $\exp(L(t)) = \varphi(t) - a$이면
   $$
   L(\beta) - L(\alpha) = 2\pi i\, W(\hat\varphi, a)
   $$
   이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers are as in the entry on the complex field; the modulus, the complex exponential $\exp$, arguments and $\arg z$, and $\pi$ are as in the entries on the modulus, the complex exponential function, the polar form, and the definition of $\pi$. The topologies of $\mathbb{C}$, $\mathbb{R}$ and their subsets are as in the entry on gluing the ends of a closed interval into a circle. The circle $\mathbb{T}$ is as in the entry on its parametrization, the function $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, is as in the entry on gluing the ends of a closed interval into a circle, and lifts through $e$ and the lift starting at $y_0$ are as in the entries on covering maps and on path lifting (1). Paths and their images are as in the entry on continuous paths, loops and fundamental groups as in the entry on the fundamental group, and the lifting correspondence $\phi_0$ as in the entry on the fundamental group of the circle. $\mathbb{Z}$ is regarded as a subset of $\mathbb{R}$.

Below, $\gamma : [0, 1] \to \mathbb{C}$ is a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$, and $a$ is a complex number not in the image $\gamma([0, 1])$.

**The path moved to the circle.** Let $u_{\gamma,a} : [0, 1] \to \mathbb{T}$ be the function with
$$
u_{\gamma,a}(t) = \frac{\gamma(t) - a}{|\gamma(t) - a|}
$$
for $t \in [0, 1]$. The denominator is $\iota(|\gamma(t) - a|)$, which is nonzero because $\gamma(t) \ne a$. By (1)(i) below, this value lies in $\mathbb{T}$.

**Winding number.** By (1) below, $u_{\gamma,a}$ has a lift through $e$, and $\tilde u(1) - \tilde u(0)$ is the same integer for every such lift $\tilde u$. This integer is written
$$
W(\gamma, a) = \tilde u(1) - \tilde u(0)
$$
and is called the **winding number** of $\gamma$ around $a$. That is, a real number $w$ is $W(\gamma, a)$ exactly when $\tilde u(1) - \tilde u(0) = w$ for every lift $\tilde u$ of $u_{\gamma,a}$ through $e$. The symbols $u_{\gamma,a}$ and $W(\gamma, a)$ have this meaning in this entry and wherever it is cited. If $\gamma(0) \ne \gamma(1)$ or $a$ lies in the image of $\gamma$, $W(\gamma, a)$ is not defined.

Then the following hold.

1. (Well defined)
   - (i) All values of $u_{\gamma,a}$ lie in $\mathbb{T}$, and $u_{\gamma,a}$ is a loop in $\mathbb{T}$ at $u_{\gamma,a}(0)$.
   - (ii) There is a real number $y_0$ with $e(y_0) = u_{\gamma,a}(0)$, and for every such $y_0$ there is a lift of $u_{\gamma,a}$ starting at $y_0$.
   - (iii) If $\tilde u_1$, $\tilde u_2$ are lifts of $u_{\gamma,a}$ through $e$, there is an integer $k$ with $\tilde u_2(t) = \tilde u_1(t) + k$ for all $t \in [0, 1]$; hence $\tilde u_2(1) - \tilde u_2(0) = \tilde u_1(1) - \tilde u_1(0)$.
   - (iv) If $\tilde u$ is a lift of $u_{\gamma,a}$, then $\tilde u(1) - \tilde u(0)$ is an integer.
2. (Continuous argument)
   - (i) If $\theta : [0, 1] \to \mathbb{R}$ is continuous and for all $t \in [0, 1]$ we have $\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))$,
     that is, $\theta(t) \in \arg(\gamma(t) - a)$, then the function with value $\theta(t)/(2\pi)$ at $t$ is a lift of $u_{\gamma,a}$, and
     $$
     W(\gamma, a) = \frac{\theta(1) - \theta(0)}{2\pi}.
     $$
   - (ii) If $\tilde u$ is a lift of $u_{\gamma,a}$, the function with value $2\pi\tilde u(t)$ at $t$ is a continuous function satisfying the condition in (i). Hence such a $\theta$ exists.
   - (iii) If $\theta_0 \in \arg(\gamma(0) - a)$, there is exactly one continuous function $\theta$ satisfying the condition in (i) with $\theta(0) = \theta_0$.
3. (Continuous logarithm) If $L : [0, 1] \to \mathbb{C}$ is continuous and $\exp(L(t)) = \gamma(t) - a$ for all $t \in [0, 1]$, then the function with value $\operatorname{Im} L(t)$ at $t$ satisfies the condition in (2)(i), and
   $$
   L(1) - L(0) = 2\pi i\, W(\gamma, a).
   $$
4. (Loops on the circle) If all values of $\gamma$ lie in $\mathbb{T}$, then $0$ is not in the image of $\gamma$ and $u_{\gamma,0} = \gamma$. Hence if $\tilde\gamma$ is a lift of $\gamma$ through $e$, then $W(\gamma, 0) = \tilde\gamma(1) - \tilde\gamma(0)$. In particular, if $\gamma(0) = 1$, then $\gamma$ is a loop in $\mathbb{T}$ at $1$ and $W(\gamma, 0) = \phi_0([\gamma])$.
5. (Functions on other closed intervals) In this item the function $\varphi$ below is used in place of $\gamma$. Let $\alpha < \beta$ be real numbers and let $\varphi : [\alpha, \beta] \to \mathbb{C}$ be continuous with $\varphi(\alpha) = \varphi(\beta)$ and $a \notin \varphi([\alpha, \beta])$. The function $\hat\varphi$ with value $\varphi(\alpha + t(\beta - \alpha))$ at $t \in [0, 1]$ is a path in $\mathbb{C}$ with $\hat\varphi(0) = \hat\varphi(1)$ and image $\varphi([\alpha, \beta])$, so $W(\hat\varphi, a)$ is defined. If $L : [\alpha, \beta] \to \mathbb{C}$ is continuous and $\exp(L(t)) = \varphi(t) - a$ for all $t \in [\alpha, \beta]$, then
   $$
   L(\beta) - L(\alpha) = 2\pi i\, W(\hat\varphi, a).
   $$
:::

## 직관

점 $a$에 서서 연속 경로 $\gamma$를 따라 움직이는 점을 바라본다고 합시다. 바라보는 방향, 곧 $\gamma(t) - a$를 그 길이로 나눈 단위 복소수 $u_{\gamma,a}(t)$는 원 $\mathbb{T}$ 위를 움직입니다. $\gamma$가 닫혀 있으면 이 방향도 처음 방향으로 돌아오므로 $u_{\gamma,a}$는 원 위의 닫힌 연속 경로이고, 원의 기본군에서 본 대로 이것을 실직선으로 들어올린 끝점과 시작점의 차가 원을 몇 바퀴 돌았는가를 셉니다. 그것이 $\gamma$가 $a$를 몇 바퀴 감았는가, 곧 감는 수입니다.

같은 수를 편각으로 셀 수도 있습니다. 편각은 $2\pi$의 정수배만큼 정해지지 않으므로 한 점마다 아무렇게나 고르면 끊기지만, 들어올림에 $2\pi$를 곱하면 $t$를 따라 끊기지 않게 고른 편각 $\theta(t)$가 됩니다((2)). 그 총 변화 $\theta(1) - \theta(0)$을 $2\pi$로 나눈 것이 감는 수입니다. 편각에 길이의 로그를 실수부로 붙이면 $\gamma - a$의 연속 로그가 되므로, 연속 로그의 변화로도 감는 수를 읽을 수 있습니다((3)). 복소해석에서 $\int_\gamma (z - a)^{-1}\,dz$로 감는 수를 셀 때 쓰는 것이 이 (3)입니다.

$\gamma$가 닫혀 있다는 것이 감는 수가 정수인 까닭입니다. 시작 방향과 끝 방향이 같으므로 들어올림의 두 끝은 같은 점 위에 놓이고, $e$의 같은 값을 주는 두 실수의 차는 정수입니다.

:::figure{name="winding-number" alt="왼쪽에서 두 바퀴를 돌고 오른쪽에서 반대로 한 바퀴를 도는 닫힌 곡선과, 두 바퀴 감긴 곳에 놓인 점 a. 아래 그래프는 들어올림이 0과 1 사이에서 2만큼 커지는 것을 보여 준다."}
점 $a$를 옮기면 $W(\gamma, a)$가 $-1$, $0$, $1$, $2$ 가운데에서 바뀝니다. $t$를 옮기면 $a$에서 $\gamma(t)$를 바라보는 방향이 돌고, 그것을 들어올린 값 $\tilde u(t)$가 아래 그래프를 따라 움직입니다. 그래프는 어림으로 계산한 것이고, 오른쪽의 화살표가 $\tilde u(1) - \tilde u(0) = W(\gamma, a)$입니다.
:::

## 증명

:::idea
$u_{\gamma,a}$가 원 위의 닫힌 연속 경로라는 것을 확인하면, 들어올림이 있다는 것은 경로 들어올림에서, 들어올림에 따르지 않는다는 것은 연결공간 위의 두 들어올림이 정수만큼 차이 난다는 것에서 나옵니다. 연속 편각과 연속 로그는 들어올림에 $2\pi$나 $2\pi i$를 곱한 것으로 옮겨 생각합니다.
:::

:::hint
(3): $\exp(L(t)) = \exp(\operatorname{Re} L(t)) \exp(i \operatorname{Im} L(t))$이고 $|\exp(L(t))| = \exp(\operatorname{Re} L(t))$입니다. 또 $\exp(L(1)) = \exp(L(0))$입니다.
:::

:::proof
아래에서 "원 (1)의 (ii)"는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호, "피복 (3)의 (ii)"는 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 번호, "경로 들어올림 (1)"은 [[path-lifting|경로 들어올림]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "절댓값 (4)"는 [[modulus-of-complex-number]]의 번호, "덧셈 법칙 (4)"는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 번호이다. 피복 (1)의 (iii)에 의해 $e$는 피복 사상이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$은 연결공간이다. [[definition-of-pi|원주율]]에 의해 $0 < \pi$이므로 $2\pi \ne 0$이다. 실수의 계산은 [[real-number-arithmetic]]으로 한다.

**(1)의 (i).** $t \in [0, 1]$이면 $z = \gamma(t) - a \ne 0$이므로 절댓값 (1)에 의해 $0 < |z|$이고, 절댓값 (4)와 (5)에 의해
$$
\left| \frac{z}{\iota(|z|)} \right| = \frac{|z|}{|z|} = 1
$$
이므로 $u_{\gamma,a}(t) \in \mathbb{T}$이다. $\gamma(0) = \gamma(1)$이므로 $u_{\gamma,a}(0) = u_{\gamma,a}(1)$이다. 연속성: 모든 값이 $a$인 상수함수는 연산 (2)에 의해 연속이므로 연산 (3)에 의해 $\gamma - a$와 $|\gamma - a| : [0, 1] \to \mathbb{R}$가 연속이고, 연산 (2)에 의해 $\iota$가 연속이므로 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $\iota \circ |\gamma - a|$가 연속이다. 이 함수의 값은 모두 $0$이 아니므로 연산 (4)의 (i)에 의해 $u_{\gamma,a}$는 $[0, 1]$에서 $\mathbb{C}$로의 함수로서 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $\mathbb{T}$로 둔 $u_{\gamma,a}$도 연속이다. 따라서 $u_{\gamma,a}$는 $u_{\gamma,a}(0)$에서의 $\mathbb{T}$의 닫힌 연속 경로이다.

**(1)의 (ii).** 원 (1)의 (iv)에 의해 $e$는 전사이므로 $e(y_0) = u_{\gamma,a}(0)$인 실수 $y_0$이 있다. 그런 $y_0$마다 경로 들어올림 (1)에 의해 $y_0$에서 시작하는 $u_{\gamma,a}$의 들어올림이 있다.

**(1)의 (iii).** $[0, 1]$은 연결공간이므로 피복 (3)의 (ii)에 의해 그런 정수 $k$가 있고, $\tilde u_2(1) - \tilde u_2(0) = (\tilde u_1(1) + k) - (\tilde u_1(0) + k) = \tilde u_1(1) - \tilde u_1(0)$이다.

**(1)의 (iv).** $e(\tilde u(1)) = u_{\gamma,a}(1) = u_{\gamma,a}(0) = e(\tilde u(0))$이므로 원 (1)의 (ii)에 의해 $\tilde u(1) - \tilde u(0) \in \mathbb{Z}$이다.

(1)의 (ii)–(iv)에 의해 정의의 $W(\gamma, a)$는 하나의 정수로 정해진다.

**(2)의 (i).** $v(t) = \theta(t)/(2\pi)$로 둔다. $v$는 연속함수 $\theta$와 상수함수 $(2\pi)^{-1}$의 곱이므로 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이다. $t \in [0, 1]$이면 $r = |\gamma(t) - a|$는 양수이고 가정의 식의 양쪽을 $\iota(r)$로 나누면 $u_{\gamma,a}(t) = \exp(i\theta(t))$이다. 그런데 $2\pi i\, v(t) = i\theta(t)$이므로 $e(v(t)) = \exp(i\theta(t)) = u_{\gamma,a}(t)$이다. 따라서 $v$는 $u_{\gamma,a}$의 들어올림이고, $W(\gamma, a) = v(1) - v(0) = (\theta(1) - \theta(0))/(2\pi)$이다. 가정의 식은 [[polar-form|극형식]]의 정의에 의해 $\theta(t) \in \arg(\gamma(t) - a)$와 같은 말이다.

**(2)의 (ii).** $\theta(t) = 2\pi\tilde u(t)$는 같은 이유로 연속이다. $i\theta(t) = 2\pi i\,\tilde u(t)$이므로 $\exp(i\theta(t)) = e(\tilde u(t)) = u_{\gamma,a}(t)$이고, 양쪽에 $\iota(|\gamma(t) - a|)$를 곱하면 $\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))$이다.

**(2)의 (iii).** 있다는 것: [[polar-form|극형식]]의 정의에 의해 $\gamma(0) - a = |\gamma(0) - a| \exp(i\theta_0)$이므로 (2)의 (i)의 계산과 같이 $e(\theta_0/(2\pi)) = \exp(i\theta_0) = u_{\gamma,a}(0)$이다. (1)의 (ii)에 의해 $\theta_0/(2\pi)$에서 시작하는 $u_{\gamma,a}$의 들어올림 $\tilde u$가 있고, (2)의 (ii)에 의해 $\theta = 2\pi\tilde u$는 조건을 만족하며 $\theta(0) = \theta_0$이다. 하나뿐이라는 것: $\theta$, $\theta'$이 둘 다 조건을 만족하고 $\theta(0) = \theta'(0) = \theta_0$이면 (2)의 (i)에 의해 $\theta/(2\pi)$와 $\theta'/(2\pi)$는 $u_{\gamma,a}$의 들어올림이고 $0$에서 값이 같으므로, 피복 (3)의 (iii)에 의해 같은 함수이다. 따라서 $\theta = \theta'$이다.

**(3).** $\theta(t) = \operatorname{Im} L(t)$로 둔다. 연산 (1)에 의해 $\theta$는 연속이다. $t \in [0, 1]$이면 [[complex-field]]의 $a + bi$ 꼴로 $L(t) = \operatorname{Re} L(t) + i\theta(t)$이므로, 덧셈 법칙 (4)와 (6)에 의해
$$
\begin{aligned}
\gamma(t) - a &= \exp(L(t)) \\
&= \exp(\operatorname{Re} L(t)) \exp(i\theta(t))
\end{aligned}
$$
이고 $|\gamma(t) - a| = \exp(\operatorname{Re} L(t))$이다. 따라서 $\gamma(t) - a = |\gamma(t) - a| \exp(i\theta(t))$이고 $\theta$는 (2)의 (i)의 조건을 만족하므로 $W(\gamma, a) = (\theta(1) - \theta(0))/(2\pi)$이다. 한편 $\exp(L(1)) = \gamma(1) - a = \gamma(0) - a = \exp(L(0))$이므로 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 정수 $k$가 있어 $L(1) - L(0) = 2\pi i k$이다. 양쪽의 실수부와 허수부를 비교하면 $\operatorname{Re} L(1) = \operatorname{Re} L(0)$이고 $\theta(1) - \theta(0) = 2\pi k$이다. 따라서 $W(\gamma, a) = k$이고 $L(1) - L(0) = 2\pi i\, W(\gamma, a)$이다.

**(4).** 모든 $t$에서 $|\gamma(t)| = 1 \ne 0 = |0|$이므로 $\gamma(t) \ne 0$이고, $u_{\gamma,0}(t) = \gamma(t)/\iota(1) = \gamma(t)$이다. 두 함수 $u_{\gamma,0}$과 $\gamma$를 $[0, 1]$에서 $\mathbb{T}$로의 함수로 보면 값이 모두 같으므로 $u_{\gamma,0} = \gamma$이다([[continuous-path]]의 (5)에 의해 $\gamma$는 $\mathbb{T}$의 연속 경로이기도 하다). 그래서 $e$를 통한 $\gamma$의 들어올림 $\tilde\gamma$는 $u_{\gamma,0}$의 들어올림이고 $W(\gamma, 0) = \tilde\gamma(1) - \tilde\gamma(0)$이다. $\gamma(0) = 1$이면 $\gamma(1) = \gamma(0) = 1$이므로 $\gamma$는 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, [[fundamental-group-of-circle|원의 기본군]]의 (5)에 의해 $\phi_0([\gamma]) = \tilde\gamma(1) - \tilde\gamma(0) = W(\gamma, 0)$이다.

**(5).** [[continuous-path]]의 (7)에 의해 $\hat\varphi$는 $\varphi(\alpha)$에서 $\varphi(\beta)$로 가는 연속 경로이고 그 상은 $\varphi([\alpha, \beta])$이다. 따라서 $\hat\varphi(0) = \varphi(\alpha) = \varphi(\beta) = \hat\varphi(1)$이고 $a$는 그 상에 들지 않는다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)에 의해 $t$에서의 값이 $\alpha + t(\beta - \alpha)$인 함수 $\lambda$는 $[0, 1]$에서 $\mathbb{R}$로의 연속함수이고 그 값은 모두 $[\alpha, \beta]$에 든다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $[\alpha, \beta]$로 둔 $\lambda$도 연속이므로 $M = L \circ \lambda : [0, 1] \to \mathbb{C}$는 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 연속이다. 모든 $t \in [0, 1]$에서 $\exp(M(t)) = \varphi(\lambda(t)) - a = \hat\varphi(t) - a$이므로 (3)에 의해 $M(1) - M(0) = 2\pi i\, W(\hat\varphi, a)$이고, $M(1) = L(\beta)$, $M(0) = L(\alpha)$이다.
:::

## 예시와 반례

:::example[중심이 $1$이고 반지름이 $2$인 원을 두 바퀴 도는 연속 경로]
$\eta_2$는 [[fundamental-group-of-circle|원의 기본군]]의 $\eta_2(t) = e(2t)$입니다. $\gamma(t) = 1 + 2\eta_2(t)$로 두면 $\gamma(0) = \gamma(1) = 3$이고, 모든 $t$에서 $|\gamma(t) - 1| = 2|\eta_2(t)| = 2$이므로 $1$은 $\gamma$의 상에 들지 않습니다. $u_{\gamma,1}(t) = 2\eta_2(t)/2 = \eta_2(t)$이고, [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $t$에서의 값이 $2t$인 함수가 그 들어올림이므로
$$
W(\gamma, 1) = 2 \cdot 1 - 2 \cdot 0 = 2
$$
입니다. (2)로 보면 $\theta(t) = 4\pi t$가 연속 편각이고 $(\theta(1) - \theta(0))/(2\pi) = 2$입니다.
:::

:::example[반지름이 바뀌며 한 바퀴 도는 연속 경로]
$\gamma(t) = \iota(1 + t(1 - t))\,\eta_1(t)$로 둡니다. $t \in [0, 1]$이면 $1 + t(1 - t) \ge 1 > 0$이므로 $|\gamma(t)| = 1 + t(1 - t)$이고 $0$은 상에 들지 않으며, $\gamma(0) = \gamma(1) = 1$입니다. $\eta_1(t) = \exp(2\pi i t)$이므로
$$
\gamma(t) = |\gamma(t)| \exp(i \cdot 2\pi t)
$$
이고, $\theta(t) = 2\pi t$는 (2)의 (i)의 연속 편각입니다. 따라서 $W(\gamma, 0) = (2\pi - 0)/(2\pi) = 1$입니다. 반지름이 $1$에서 $\tfrac{5}{4}$까지 늘었다 줄어도 방향은 $\eta_1$과 같이 한 바퀴 돕니다.
:::

:::counterexample[닫히지 않은 연속 경로 $e(t/2)$]
$\varphi(t) = e(t/2)$로 정한 연속 경로는 $1$에서 $e(\tfrac{1}{2}) = -1$로 가므로 닫혀 있지 않고, 감는 수를 정하지 않습니다. 같은 식으로 $u(t) = \varphi(t)/|\varphi(t)| = \varphi(t)$를 들어올리면 $t$에서의 값이 $t/2$인 함수가 들어올림이고, 끝점과 시작점의 차는 $\tfrac{1}{2}$이어서 정수가 아닙니다. (1)의 (iv)가 $\gamma(0) = \gamma(1)$이라는 가정을 쓰는 곳이 여기입니다. 한편 (1)의 (iii)의 증명은 그 가정을 쓰지 않으므로, 이 차 $\tfrac{1}{2}$은 어느 들어올림으로 재어도 같습니다.
:::

## 확인 질문

:::check[$\gamma(t) = \exp(2\pi i t + t(1 - t))$의 $W(\gamma, 0)$은 무엇인가?]
$L(t) = 2\pi i t + t(1 - t)$로 두면 $L$은 연속이고 모든 $t$에서 $\exp(L(t)) = \gamma(t) = \gamma(t) - 0$입니다. $\exp$의 값은 $0$이 아니므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)) $0$은 상에 들지 않고, $\gamma(0) = \exp(0) = 1$이고 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $\gamma(1) = \exp(2\pi i) = e(1) = 1$입니다. (3)에 의해
$$
W(\gamma, 0) = \frac{L(1) - L(0)}{2\pi i} = \frac{2\pi i}{2\pi i} = 1
$$
입니다. $L$의 실수부 $t(1 - t)$는 길이의 로그이고, 시작과 끝에서 같은 값 $0$을 가집니다.
:::

:::check[(2)의 (iii)에서 $\theta_0$ 대신 $\theta_0 + 2\pi$로 시작하면 연속 편각은 어떻게 바뀌는가?]
$\theta$가 $\theta_0$에서 시작하는 연속 편각이면 $\theta + 2\pi$는 연속이고 $\exp(i(\theta(t) + 2\pi)) = \exp(i\theta(t))$이므로([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (5)) 조건을 만족하며 $\theta_0 + 2\pi$에서 시작합니다. (2)의 (iii)의 유일성에 의해 $\theta_0 + 2\pi$에서 시작하는 연속 편각은 $\theta + 2\pi$입니다. 시작값을 바꾸어도 총 변화 $\theta(1) - \theta(0)$은 같으므로 감는 수는 바뀌지 않습니다.
:::
