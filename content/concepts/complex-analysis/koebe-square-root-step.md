---
title: 빠진 점의 제곱근으로 넓히기
title_en: Enlarging the Image by the Square Root at an Omitted Point
aliases: [제곱근 걸음, 빠진 점의 반지름, square root step, 원판을 채우지 못한 단사 정칙함수 고치기]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "영역에서 단위 원판으로 가는 단사 정칙함수가 원판을 다 채우지 못하면, 빠진 점 가운데 0 에 가장 가까운 것을 규칙으로 하나 정하고 거기서 제곱근을 취해 새 단사 정칙함수를 만든다. 새 함수는 제곱근의 부호와 무관하게 하나로 정해지고, 기준점에서의 미분계수가 정해진 비만큼 커진다."
requires: [bounded-injective-function-from-square-roots, holomorphic-logarithm-and-roots, disk-automorphisms, biholomorphic-function, injective-holomorphic-function, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, compact-subsets-of-complex-plane, continuity-of-complex-operations, lexicographic-order-on-complex-numbers, complex-plane-as-metric-space, open-set-in-metric-space, square-root-exists, complex-number, complex-field, modulus-of-complex-number, simply-connected-regions-examples]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Theorem 6.3.1 의 증명의 셋째 문단 (p.157)"
    checked: original
    note: "출처는 f 가 전사가 아니면 빠진 점 q 를 아무것이나 잡고 φ_q ∘ f 의 정칙 제곱근 g 로 h = φ_{g(p)} ∘ g 를 만들어 |f′(p)| = (2√|q|/(1 + |q|))|h′(p)| 를 얻는다. (2), (3)의 셈은 이것과 같다. 출처는 |f′(p)| 가 가장 큰 함수가 전사임을 보이려고 이 걸음을 한 번만 쓴다. 이 항목은 걸음을 되풀이하려고 빠진 점을 절댓값이 가장 작은 것 가운데 사전식 순서로 맨 앞의 것으로 정하고(1), 결과가 제곱근의 부호에 따르지 않도록 g(p)/√ρ 를 곱하며(2), 새 함수도 원판을 채우지 못한다는 것(4)과 비의 어림(6)을 더했다."
  - ref: isabelle-hol-complex-analysis
    loc: "biholomorphic_to_disc_aux 의 증명에서 f 의 상이 원판 전체임을 보이는 부분, Riemann_Mapping.thy:279–413"
    checked: original
    note: "형식 증명은 원판을 자신 안으로 보내는 함수 k ∘ power2 ∘ q 로 f 를 새 함수로 되돌리고, 여기에 슈바르츠 보조정리를 써서 미분계수가 커진다는 것을 얻는다. 비를 셈하지는 않는다. (5)의 s 가 그 함수에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수와 미분계수는 [[complex-derivative|복소 미분]]의 것이고, 제곱근 성질은 [[bounded-injective-function-from-square-roots|제곱근으로 얻는 유계 단사 정칙함수]], 정칙 제곱근은 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 것이다. 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], $a \in \mathbb{D}$에 대한 $\varphi_a(z) = (z - a)/(1 - \overline{a}z)$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 것이다. 복소수 사이의 $\preceq_{\mathrm{lex}}$는 [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], $0$ 이상인 실수 $x$의 $\sqrt{x}$는 [[square-root-exists]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$U$가 제곱근 성질을 갖는 영역이고 $p \in U$라 하자. $f : U \to \mathbb{D}$가 단사인 정칙함수이고 $f(p) = 0$이며 $f'(p)$가 양의 실수이고, $f(U) \ne \mathbb{D}$라 하자. $\mathbb{D}$의 점 가운데 $f(U)$에 속하지 않는 것을 $f$의 **빠진 점**이라 한다. 다음이 성립한다.

1. (빠진 점의 반지름) $f$의 빠진 점의 절댓값 가운데 가장 작은 것이 있다. 이것을 $\rho(f)$로 쓰고 $f$의 **빠진 점의 반지름**이라 한다. $0 < \rho(f) < 1$이고 $B(0, \rho(f)) \subseteq f(U)$이다. 또 절댓값이 $\rho(f)$인 빠진 점 $q$ 가운데, 절댓값이 $\rho(f)$인 모든 빠진 점 $w$에서 $q \preceq_{\mathrm{lex}} w$인 것이 정확히 하나 있다. 이것을 $q(f)$로 쓴다.

아래에서 $\rho = \rho(f)$, $q = q(f)$로 쓴다.

2. (**제곱근 걸음**) $\varphi_q \circ f$의 값은 모두 $0$이 아니므로 정칙 제곱근 $g : U \to \mathbb{C}$가 있다. $g$의 모든 값은 $\mathbb{D}$에 속하고 $|g(p)| = \sqrt{\rho}$이다. $z \in U$에서의 값이
   $$
   \frac{g(p)}{\sqrt{\rho}}\,\varphi_{g(p)}(g(z))
   $$
   인 함수는 정칙 제곱근 $g$를 어느 것으로 잡아도 같다. 이 함수를 $\operatorname{step}(f)$로 쓴다.
3. (다시 같은 꼴) $\operatorname{step}(f) : U \to \mathbb{D}$는 단사인 정칙함수이고 $\operatorname{step}(f)(p) = 0$이며
   $$
   \operatorname{step}(f)'(p) = \frac{1 + \rho}{2\sqrt{\rho}}\,f'(p)
   $$
   이다. 이 수는 $f'(p)$보다 큰 양의 실수이다.
4. (채우지 못한다) $q/\sqrt{\rho}$는 $\operatorname{step}(f)$의 빠진 점이다. 따라서 $\operatorname{step}(f)(U) \ne \mathbb{D}$이고 $\rho(\operatorname{step}(f)) \le \sqrt{\rho}$이다.
5. (되돌리는 함수) 정칙함수 $s : \mathbb{D} \to \mathbb{D}$로서 $f = s \circ \operatorname{step}(f)$이고 $s(0) = 0$이며 $s'(0) = \dfrac{2\sqrt{\rho}}{1 + \rho}$인 것이 있다.
6. (비의 어림) $0 < x \le 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   \frac{1 + x}{2\sqrt{x}} &= 1 + \frac{(1 - \sqrt{x})^2}{2\sqrt{x}} \\
   &\ge 1 + \frac{(1 - x)^2}{8}
   \end{aligned}
   $$
   이다.

$\rho(f)$, $q(f)$, $\operatorname{step}(f)$는 이 강의의 리만 사상 정리 단원에서 쓰는 이름이다. $\rho(f)$는 유사쌍곡거리 $\rho_{\mathbb{D}}$와 다른 것이다.
:::

:::english
Let $U$ be a region with the square root property and let $p \in U$. Let $f : U \to \mathbb{D}$ be an injective holomorphic function such that $f(p) = 0$, $f'(p)$ is a positive real number, and $f(U) \ne \mathbb{D}$. A point of $\mathbb{D}$ not belonging to $f(U)$ is called an **omitted point** of $f$. The following hold.

1. (Radius of the omitted points) Among the absolute values of the omitted points of $f$ there is a smallest one. We write $\rho(f)$ for it and call it the **radius of the omitted points** of $f$. We have $0 < \rho(f) < 1$ and $B(0, \rho(f)) \subseteq f(U)$. Moreover, among the omitted points $q$ of absolute value $\rho(f)$ there is exactly one such that $q \preceq_{\mathrm{lex}} w$ for all omitted points $w$ of absolute value $\rho(f)$. We write $q(f)$ for it.

Below we write $\rho = \rho(f)$ and $q = q(f)$.

2. (**Square root step**) No value of $\varphi_q \circ f$ is $0$, so it has a holomorphic square root $g : U \to \mathbb{C}$. All values of $g$ lie in $\mathbb{D}$ and $|g(p)| = \sqrt{\rho}$. The function whose value at $z \in U$ is
   $$
   \frac{g(p)}{\sqrt{\rho}}\,\varphi_{g(p)}(g(z))
   $$
   is the same whichever holomorphic square root $g$ is taken. We write $\operatorname{step}(f)$ for this function.
3. (The same form again) $\operatorname{step}(f) : U \to \mathbb{D}$ is an injective holomorphic function, $\operatorname{step}(f)(p) = 0$ and
   $$
   \operatorname{step}(f)'(p) = \frac{1 + \rho}{2\sqrt{\rho}}\,f'(p).
   $$
   This number is a positive real number larger than $f'(p)$.
4. (It does not fill the disk) $q/\sqrt{\rho}$ is an omitted point of $\operatorname{step}(f)$. Hence $\operatorname{step}(f)(U) \ne \mathbb{D}$ and $\rho(\operatorname{step}(f)) \le \sqrt{\rho}$.
5. (The function leading back) There is a holomorphic function $s : \mathbb{D} \to \mathbb{D}$ such that $f = s \circ \operatorname{step}(f)$, $s(0) = 0$ and $s'(0) = \dfrac{2\sqrt{\rho}}{1 + \rho}$.
6. (Estimate of the ratio) For all real numbers $x$ with $0 < x \le 1$
   $$
   \begin{aligned}
   \frac{1 + x}{2\sqrt{x}} &= 1 + \frac{(1 - \sqrt{x})^2}{2\sqrt{x}} \\
   &\ge 1 + \frac{(1 - x)^2}{8}.
   \end{aligned}
   $$

The names $\rho(f)$, $q(f)$ and $\operatorname{step}(f)$ are used in the unit on the Riemann mapping theorem of this course. The number $\rho(f)$ is different from the pseudohyperbolic distance $\rho_{\mathbb{D}}$.
:::

## 직관

$f$가 $U$를 원판 안에 겹치지 않게 넣었지만 원판에 빈 곳이 남았다고 합시다. 빈 곳을 줄이려면 어떻게 고쳐야 할까요?

$w$를 $w^2$으로 보내는 함수는 원판을 자신 안으로 보내고, $0$ 가까이의 점을 $0$ 쪽으로 더 당깁니다. 그 거꾸로인 제곱근은 $0$ 가까이의 점을 바깥으로 밀어냅니다. 다만 제곱근을 하나로 이어 고르려면 $f$의 값에 $0$이 없어야 합니다. 그래서 먼저 빠진 점 $q$를 $\varphi_q$로 $0$에 옮기고, 제곱근을 취한 뒤, 기준점 $p$의 값을 다시 $0$으로 옮깁니다. $s$는 이 세 걸음을 거꾸로 한 것이고 그 가운데에 제곱이 들어 있어, $0$에서의 미분계수가 $1$보다 작습니다. 그러니 $\operatorname{step}(f)$의 미분계수는 $f$의 것보다 큽니다.

얼마나 커지는지는 $\rho$만으로 정해집니다. $\rho$가 $1$에서 멀면 많이 커지고, $\rho$가 $1$에 가까우면 거의 커지지 않습니다. 이 셈을 거꾸로 읽는 것이 이 걸음의 쓸모입니다. 미분계수가 거의 커지지 않았다면 빠진 점은 모두 원판의 가장자리 가까이에 있습니다.

빠진 점은 여럿이고 제곱근은 둘입니다. 이 걸음을 되풀이하려면 매번 결과가 하나로 정해져 있어야 하므로, 빠진 점은 (1)의 규칙으로 하나를 정하고 제곱근은 어느 것이든 결과가 같게 앞에 수를 곱했습니다.

## 증명

:::idea
빠진 점 가운데 절댓값이 가장 작은 것들은 콤팩트 집합을 이룬다. 거기서 실수부가, 그다음 허수부가 가장 작은 점이 $q(f)$이다. 나머지는 $\varphi_a$의 성질과 연쇄법칙으로 셈한다.
:::

:::hint
$g$를 $-g$로 바꾸면 $g(p)$의 부호가 바뀌고, $\varphi_{-b}(-w) = -\varphi_b(w)$이다.
:::

:::proof
**(1)** $f(U) \ne \mathbb{D}$이므로 빠진 점 $w_0$이 있다. $K = \{w \in \mathbb{C} : |w| \le |w_0|,\ w \notin f(U)\}$로 두자. [[injective-holomorphic-function|단사인 정칙함수]]의 (2)의 (i)에 의해 $f(U)$는 열린집합이므로 $K$는 닫힌집합이고 유계이며, $w_0 \in K$이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)과 (4)의 (ii)에 의해 $K$의 점 가운데 절댓값이 가장 작은 것이 있고, 그 절댓값을 $\rho$라 하자. $\rho \le |w_0| < 1$이다. 절댓값이 $|w_0|$보다 큰 빠진 점의 절댓값은 $\rho$보다 크므로, $\rho$는 빠진 점의 절댓값 가운데 가장 작은 것이다. $0 = f(p) \in f(U)$이므로 $0 \notin K$이고 $\rho > 0$이다. $|w| < \rho$이면 $w \in \mathbb{D}$이고 $w$는 빠진 점이 아니므로 $w \in f(U)$이다.

$K_1 = \{w \in \mathbb{C} : |w| = \rho,\ w \notin f(U)\}$는 공집합이 아니고 닫힌집합이며 유계이므로 콤팩트이다. 복소평면의 콤팩트 집합의 (4)의 (i)에 의해 $K_1$에서 $\operatorname{Re} w$의 최솟값 $x_0$이 있다. $K_2 = \{w \in K_1 : \operatorname{Re} w = x_0\}$도 공집합이 아닌 콤팩트 집합이므로 $K_2$에서 $\operatorname{Im} w$가 가장 작은 점 $q$가 있다. $w \in K_1$이면 $x_0 < \operatorname{Re} w$이거나, $w \in K_2$이고 $\operatorname{Im} q \le \operatorname{Im} w$이다. 곧 $q \preceq_{\mathrm{lex}} w$이다. 이런 점이 $q$와 $q'$이면 $q \preceq_{\mathrm{lex}} q'$이고 $q' \preceq_{\mathrm{lex}} q$이므로, 복소수의 사전식 순서의 (1)에 의해 $q = q'$이다.

**(2)** $\varphi_q$는 단사이고 $\varphi_q(q) = 0$인데 $q \notin f(U)$이므로 $\varphi_q \circ f$의 값은 모두 $0$이 아니다. 이 함수는 정칙함수이므로 제곱근 성질에 의해 정칙 제곱근 $g$가 있다. $|g(z)|^2 = |\varphi_q(f(z))| < 1$이므로 $|g(z)| < 1$이다. $f(p) = 0$이므로
$$
g(p)^2 = \varphi_q(0) = -q
$$
이고 $|g(p)|^2 = \rho$, 곧 $|g(p)| = \sqrt{\rho}$이다.

$U$는 $p$를 품으므로 공집합이 아닌 영역이고, 정칙 로그와 정칙 n제곱근의 (4)의 (ii)에 의해 $\varphi_q \circ f$의 정칙 제곱근은 $g$와 $-g$ 둘뿐이다. $b = g(p)$로 두면 $-g$의 $p$에서의 값은 $-b$이고, 단위 원판의 쌍정칙 자기동형의 (1)에 의해 $\varphi_{-b}(-w) = -\varphi_b(w)$이므로
$$
\begin{aligned}
&\frac{-b}{\sqrt{\rho}}\,\varphi_{-b}(-g(z)) \\
&\quad = \frac{b}{\sqrt{\rho}}\,\varphi_b(g(z))
\end{aligned}
$$
이다. 따라서 두 제곱근은 같은 함수를 준다.

아래에서 $g$를 하나 잡고 $b = g(p)$, $\lambda = b/\sqrt{\rho}$로 두자. $|\lambda| = 1$이고 $\operatorname{step}(f) = \lambda(\varphi_b \circ g)$이다.

**(3)** $|\lambda| = 1$이고 $\varphi_b$의 값은 $\mathbb{D}$에 속하므로 $\operatorname{step}(f)$는 $U$에서 $\mathbb{D}$로의 정칙함수이다. $\operatorname{step}(f)(z) = \operatorname{step}(f)(w)$이면 $\varphi_b$가 단사이므로 $g(z) = g(w)$이고, 제곱하면 $\varphi_q(f(z)) = \varphi_q(f(w))$이며, $\varphi_q$와 $f$가 단사이므로 $z = w$이다. $\operatorname{step}(f)(p) = \lambda\varphi_b(b) = 0$이다.

$g^2 = \varphi_q \circ f$의 양변을 $p$에서 미분하면, 단위 원판의 쌍정칙 자기동형의 (1)의 $\varphi_q'(0) = 1 - |q|^2$과 [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (5)에 의해
$$
2b\,g'(p) = (1 - \rho^2)\,f'(p)
$$
이다. $b \ne 0$이고 $\varphi_b'(b) = 1/(1 - |b|^2) = 1/(1 - \rho)$이므로
$$
\begin{aligned}
\operatorname{step}(f)'(p) &= \lambda\,\varphi_b'(b)\,g'(p) \\
&= \frac{b}{\sqrt{\rho}} \cdot \frac{1}{1 - \rho} \\
&\qquad \cdot \frac{(1 - \rho^2)\,f'(p)}{2b} \\
&= \frac{1 + \rho}{2\sqrt{\rho}}\,f'(p)
\end{aligned}
$$
이다. $0 < \rho < 1$이므로 $1 + \rho - 2\sqrt{\rho} = (1 - \sqrt{\rho})^2 > 0$이고 $f'(p) > 0$이므로, 이 수는 $f'(p)$보다 크다.

**(4)** $g$의 값은 $0$이 아니고 $\varphi_b$는 단사이므로 $\varphi_b(g(z)) \ne \varphi_b(0) = -b$이다. 따라서 $\operatorname{step}(f)$는
$$
-\lambda b = -\frac{b^2}{\sqrt{\rho}} = \frac{q}{\sqrt{\rho}}
$$
를 값으로 갖지 않는다. 이 수의 절댓값은 $\rho/\sqrt{\rho} = \sqrt{\rho} < 1$이므로 $\operatorname{step}(f)$의 빠진 점이다. (3)에 의해 $\operatorname{step}(f)$도 $f$와 같은 가정을 만족하므로 (1)의 $\rho(\operatorname{step}(f))$가 정해지고 $\sqrt{\rho}$ 이하이다.

**(5)** $w \in \mathbb{D}$에서의 값이
$$
s(w) = \varphi_{-q}\bigl(\varphi_{-b}(\lambda^{-1}w)^2\bigr)
$$
인 함수 $s$는 $\mathbb{D}$의 점의 제곱이 $\mathbb{D}$에 속하므로 $\mathbb{D}$에서 $\mathbb{D}$로의 정칙함수이다. $\varphi_{-b} = \varphi_b^{-1}$, $\varphi_{-q} = \varphi_q^{-1}$이므로 $U$의 모든 $z$에서
$$
\begin{aligned}
s(\operatorname{step}(f)(z)) &= \varphi_{-q}\bigl(g(z)^2\bigr) \\
&= f(z)
\end{aligned}
$$
이다. $z = p$를 넣으면 $s(0) = f(p) = 0$이다. 이 등식을 $p$에서 미분하면 $s'(0)\operatorname{step}(f)'(p) = f'(p)$이므로 (3)에 의해 $s'(0) = 2\sqrt{\rho}/(1 + \rho)$이다.

**(6)** $1 + x = 2\sqrt{x} + (1 - \sqrt{x})^2$이므로 첫 등식이 나온다. $0 < \sqrt{x} \le 1$이고 $1 - x = (1 - \sqrt{x})(1 + \sqrt{x})$이므로 $0 \le 1 - x \le 2(1 - \sqrt{x})$이고, 제곱하면 $(1 - x)^2 \le 4(1 - \sqrt{x})^2$이다. $2\sqrt{x} \le 2$이므로
$$
\frac{(1 - \sqrt{x})^2}{2\sqrt{x}} \ge \frac{(1 - \sqrt{x})^2}{2} \ge \frac{(1 - x)^2}{8}
$$
이다.
:::

## 예시와 반례

:::example[반지름을 따라 자른 원판]
$U = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ -1 < t \le -1/4\}$, $p = 0$이고 $f(z) = z$라 합시다. $U$의 모든 점은 $0$과 잇는 선분이 $U$에 들므로 $U$는 별 모양이고, [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)에 의해 단일연결 영역입니다. 빠진 점은 $-1 < t \le -1/4$인 실수 $t$이므로 $\rho = 1/4$, $q = -1/4$입니다.
$$
\varphi_q(z) = \frac{z + 1/4}{1 + z/4} = \frac{4z + 1}{z + 4}
$$
은 $0$에서 값이 $1/4$이고, $g(0) = 1/2$인 제곱근 $g$를 잡으면 $\operatorname{step}(f)(z) = \dfrac{2g(z) - 1}{2 - g(z)}$입니다. $0$에서의 미분계수는 $\dfrac{5/4}{2 \cdot 1/2} = \dfrac{5}{4}$로 커졌습니다.

$\varphi_q(U)$는 $\mathbb{D}$에서 $-1 < t \le 0$인 실수 $t$를 뺀 집합이고, $g(U)$는 $\{w \in \mathbb{D} : \operatorname{Re} w > 0\}$입니다. 선분 하나였던 빈 곳이 벌어져 원판의 절반이 되었습니다. 빈 곳은 넓어졌지만, $\operatorname{step}(f)$의 빠진 점 가운데 $0$에 가장 가까운 것은 $-1/2$로 전보다 멀어졌습니다. $\operatorname{Re} w \le 0$이고 $|w| < 1$이면 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (2)에서 $|1 - w/2|^2 = 1 - \operatorname{Re} w + |w|^2/4 \ge 1$이므로 $|\varphi_{1/2}(w)|^2 \ge 1 - 3/4$이고, 등호는 $w = 0$일 때 성립하기 때문입니다.
:::

:::example[가장 가까운 빠진 점이 둘일 때]
$U = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ 1/2 \le |t| < 1\}$, $p = 0$, $f(z) = z$이면 절댓값이 가장 작은 빠진 점은 $1/2$과 $-1/2$입니다. $-1/2 \preceq_{\mathrm{lex}} 1/2$이므로 $q(f) = -1/2$입니다. $1/2$을 썼어도 (3)–(5)의 셈은 같지만, 얻는 함수는 다릅니다. 규칙을 하나 정해 두면 $\operatorname{step}(f)$는 $f$만으로 정해집니다.
:::

:::counterexample[한 점을 뺀 원판]
$U = \mathbb{D} - \{1/2\}$, $p = 0$, $f(z) = z$이면 빠진 점은 $1/2$ 하나입니다. $\varphi_{1/2} \circ f$는 $U$에서 $0$이 되지 않지만 정칙 제곱근이 없습니다. $\varphi_{1/2}(U) = \mathbb{D} - \{0\}$이어서, 제곱근 $g$가 있다면 $g \circ \varphi_{1/2}^{-1}$은 $\mathbb{D} - \{0\}$ 위의 $w$의 정칙 제곱근이 되어 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (7)의 (ii)와 어긋납니다. (2)에는 $U$의 제곱근 성질이 필요합니다.
:::

## 확인 질문

:::check[$\rho = 1/9$이면 미분계수는 몇 배가 됩니까?]
$\dfrac{1 + 1/9}{2 \cdot 1/3} = \dfrac{10/9}{2/3} = \dfrac{5}{3}$배가 됩니다. 새 함수는 $q/\sqrt{\rho} = 3q$를 값으로 갖지 않습니다.
:::

:::check[$U$가 연결이 아니면 (2)의 어느 곳이 막힙니까?]
정칙 제곱근이 $g$와 $-g$ 둘뿐이라는 곳입니다. $U$가 서로 만나지 않는 두 원판의 합집합이면 한쪽 원판에서만 부호를 바꾼 함수도 정칙 제곱근입니다. $p$가 든 쪽의 $g(p)$는 그대로인데 다른 쪽의 값이 달라지므로 결과가 하나로 정해지지 않습니다.
:::
