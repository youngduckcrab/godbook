---
title: 슈바르츠–픽 정리
title_en: Schwarz–Pick Theorem
aliases: [슈바르츠-픽 보조정리, 유사쌍곡거리, Schwarz-Pick lemma, Schwarz-Pick theorem, pseudohyperbolic distance]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판을 자신 안으로 보내는 정칙함수는 유사쌍곡거리를 늘리지 않는다. 한 쌍의 서로 다른 점에서라도 그대로이면 쌍정칙 자기동형이고, 자기동형은 모든 쌍에서 그대로 둔다. 도함수의 절댓값과 함숫값의 절댓값에 대한 어림도 함께 얻는다."
requires: [biholomorphic-function, disk-automorphisms, schwarz-lemma, complex-derivative, complex-derivative-rules, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, metric-space]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.5.2 소절 Automorphisms of the disc, Exercise 3.5.10 과 그 뒤 문단 (p.90); 6.3.1 소절, Exercise 6.3.5 (p.159)"
    checked: original
    note: "(1), (2), (3)은 출처가 증명하라고 낸 Exercise 3.5.10 의 내용이다. 출처는 (1)의 양변을 |f(z) − f(ζ)|/|1 − \\overline{f(ζ)}f(z)| 꼴의 식으로 적고, 뒤 문단에서 f(a) = b 이면 |f′(a)| ≤ (1 − |b|²)/(1 − |a|²) 라고 다시 쓰며, 등호이면 f = φ_{−b}(e^{iθ}φ_a) 꼴이라고 적는다. 이 항목은 그 식에 기호 ρ_𝔻 를 주고 거리라는 것까지 증명한다. '유사쌍곡거리'는 pseudohyperbolic distance 를 옮긴 이름이다. Exercise 6.3.5 의 a)는 ℂ 가 아닌 단일연결 영역에서 서로 다른 두 점을 고정하는 정칙 자기사상이 항등함수임을 보이게 하는 문제로, 확인 질문 '정칙함수 $f : \\mathbb{D} \\to \\mathbb{D}$가 서로 다른 두 점 $p$, $q$를 움직이지 않으면 $f$는 무엇입니까?'를 넓힌 것이다."
  - ref: fornaess-complex-dynamics
    loc: "Lemma 3.7 과 그 앞의 푸앵카레 계량 문단 (p.29)"
    checked: original
    note: "출처는 접벡터의 길이를 |ξ|/(1 − |z|²) 로 재는 거리에 대하여, 자기동형이 아닌 정칙함수는 서로 다른 두 점의 거리를 줄인다는 것을 증명한다. 두 점을 0 으로 옮기고 슈바르츠 보조정리를 쓰는 길은 이 항목과 같다. 출처의 ρ 는 곡선의 길이의 하한으로 정한 거리로, 이 항목의 ρ_𝔻 와 다른 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D}$와 쌍정칙 자기동형의 군 $\operatorname{Bih}(\mathbb{D})$는 [[biholomorphic-function|쌍정칙 함수]], $a \in \mathbb{D}$에 대한 $\varphi_a(z) = (z - a)/(1 - \overline{a}z)$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 거리는 [[metric-space]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다.

$z$, $w \in \mathbb{D}$에 대하여 실수
$$
\rho_{\mathbb{D}}(z, w) = |\varphi_w(z)| = \frac{|z - w|}{|1 - \overline{w}z|}
$$
를 정한다. $\varphi_w$의 값은 $\mathbb{D}$에 속하므로 $0 \le \rho_{\mathbb{D}}(z, w) < 1$이다. 또 $\rho_{\mathbb{D}}(z, 0) = |z|$이다.

$f : \mathbb{D} \to \mathbb{D}$가 정칙함수라 하자. 값이 $\mathbb{D}$에 드는 상수함수여도 된다. 다음이 성립한다.

1. (**슈바르츠–픽 부등식**) $\mathbb{D}$의 모든 $z$, $w$에서
   $$
   \rho_{\mathbb{D}}(f(z), f(w)) \le \rho_{\mathbb{D}}(z, w)
   $$
   이다.
2. (도함수) $\mathbb{D}$의 모든 $z$에서
   $$
   \frac{|f'(z)|}{1 - |f(z)|^2} \le \frac{1}{1 - |z|^2}
   $$
   이다.
3. (등호) $z \ne w$인 한 쌍의 점 $z$, $w \in \mathbb{D}$에서 (1)이 등식이거나 한 점 $z \in \mathbb{D}$에서 (2)가 등식이면 $f \in \operatorname{Bih}(\mathbb{D})$이다. 거꾸로 $f \in \operatorname{Bih}(\mathbb{D})$이면 (1)은 모든 $z$, $w$에서, (2)는 모든 $z$에서 등식이다.
4. (거리) $z$, $w$, $a$가 $\mathbb{D}$의 점일 때 다음이 성립한다.
   - (i) $\rho_{\mathbb{D}}(z, w) = \rho_{\mathbb{D}}(w, z)$이고, $\rho_{\mathbb{D}}(z, w) = 0$인 것은 정확히 $z = w$일 때이다.
   - (ii) $0 \le s \le s' < 1$이고 $0 \le t \le t' < 1$인 실수에 대하여
     $$
     \frac{s + t}{1 + st} \le \frac{s' + t'}{1 + s't'} < 1
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\rho_{\mathbb{D}}(z, w) \\
     &\quad \le \frac{\rho_{\mathbb{D}}(z, a) + \rho_{\mathbb{D}}(a, w)}{1 + \rho_{\mathbb{D}}(z, a)\rho_{\mathbb{D}}(a, w)}
     \end{aligned}
     $$
     이다.
   - (iv) $\rho_{\mathbb{D}}$는 $\mathbb{D}$ 위의 거리이다. 이것을 **유사쌍곡거리**(pseudohyperbolic distance)라 한다.
5. (함숫값의 어림) $c = f(0)$이면 $\mathbb{D}$의 모든 $z$에서
   $$
   |f(z)| \le \frac{|c| + |z|}{1 + |c||z|}
   $$
   이다.
:::

:::english
The unit disk $\mathbb{D}$ and the group $\operatorname{Bih}(\mathbb{D})$ of its biholomorphic automorphisms, the function $\varphi_a(z) = (z - a)/(1 - \overline{a}z)$ for $a \in \mathbb{D}$, holomorphic functions and derivatives, metrics, complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the conjugate and the modulus are those of their entries.

For $z$, $w \in \mathbb{D}$ define the real number
$$
\rho_{\mathbb{D}}(z, w) = |\varphi_w(z)| = \frac{|z - w|}{|1 - \overline{w}z|}.
$$
Since the values of $\varphi_w$ belong to $\mathbb{D}$, we have $0 \le \rho_{\mathbb{D}}(z, w) < 1$. Moreover $\rho_{\mathbb{D}}(z, 0) = |z|$.

Let $f : \mathbb{D} \to \mathbb{D}$ be holomorphic. It may be a constant function with value in $\mathbb{D}$. The following hold.

1. (**Schwarz–Pick inequality**) For all $z$, $w$ in $\mathbb{D}$
   $$
   \rho_{\mathbb{D}}(f(z), f(w)) \le \rho_{\mathbb{D}}(z, w).
   $$
2. (Derivative) For all $z$ in $\mathbb{D}$
   $$
   \frac{|f'(z)|}{1 - |f(z)|^2} \le \frac{1}{1 - |z|^2}.
   $$
3. (Equality) If (1) is an equality for one pair of points $z$, $w \in \mathbb{D}$ with $z \ne w$, or if (2) is an equality at one point $z \in \mathbb{D}$, then $f \in \operatorname{Bih}(\mathbb{D})$. Conversely, if $f \in \operatorname{Bih}(\mathbb{D})$, then (1) is an equality for all $z$, $w$ and (2) is an equality for all $z$.
4. (Metric) Let $z$, $w$, $a$ be points of $\mathbb{D}$.
   - (i) $\rho_{\mathbb{D}}(z, w) = \rho_{\mathbb{D}}(w, z)$, and $\rho_{\mathbb{D}}(z, w) = 0$ exactly when $z = w$.
   - (ii) For real numbers with $0 \le s \le s' < 1$ and $0 \le t \le t' < 1$
     $$
     \frac{s + t}{1 + st} \le \frac{s' + t'}{1 + s't'} < 1.
     $$
   - (iii)
     $$
     \begin{aligned}
     &\rho_{\mathbb{D}}(z, w) \\
     &\quad \le \frac{\rho_{\mathbb{D}}(z, a) + \rho_{\mathbb{D}}(a, w)}{1 + \rho_{\mathbb{D}}(z, a)\rho_{\mathbb{D}}(a, w)}.
     \end{aligned}
     $$
   - (iv) $\rho_{\mathbb{D}}$ is a metric on $\mathbb{D}$, called the **pseudohyperbolic distance**.
5. (Bound for the values) If $c = f(0)$, then for all $z$ in $\mathbb{D}$
   $$
   |f(z)| \le \frac{|c| + |z|}{1 + |c||z|}.
   $$
:::

## 직관

슈바르츠 보조정리는 중심을 그대로 두는 함수에 대한 것입니다. 그런데 원판의 자기동형으로 아무 점이나 중심으로 옮길 수 있으니, 중심이 특별할 까닭이 없습니다. $w$를 중심으로 옮기고 $f(w)$도 중심으로 옮긴 다음 슈바르츠 보조정리를 쓰면 (1)이 나옵니다.

$\rho_{\mathbb{D}}(z, w)$는 "$w$를 중심으로 옮겼을 때 $z$가 중심에서 얼마나 떨어져 있는가"입니다. 분모 때문에 가장자리 가까이의 두 점은 보통 거리가 짧아도 이 값이 클 수 있습니다. 이렇게 재면 원판을 자신 안으로 보내는 정칙함수는 어느 두 점도 더 멀어지게 하지 못하고, 자기동형은 이 값을 바꾸지 않습니다.

(2)는 (1)에서 두 점이 가까워질 때의 모습입니다. $f(z)$가 가장자리에 가까우면 $1 - |f(z)|^2$이 작으므로 $|f'(z)|$도 작아야 합니다. (5)는 $f(0)$이 가장자리에서 떨어져 있으면 다른 점에서의 값도 얼마만큼은 떨어져 있다는 뜻입니다.

## 증명

:::idea
$g = \varphi_{f(w)} \circ f \circ \varphi_{-w}$는 $0$을 $0$으로 보낸다. $g$에 [[schwarz-lemma|슈바르츠 보조정리]]를 쓰면 (1), (2), (3)이 나온다. (4)의 (iii)은 $a$를 중심으로 옮겨 $a = 0$인 경우로 바꾸고, 그때는 $1 - |\varphi_t(s)|^2$의 식에서 분모를 어림한다.
:::

:::hint
$(1 + xy)^2 - (x + y)^2 = (1 - x^2)(1 - y^2)$이다.
:::

:::proof
$w \in \mathbb{D}$를 잡고 $g = \varphi_{f(w)} \circ f \circ \varphi_{-w}$로 두자. 단위 원판의 쌍정칙 자기동형의 (1)에 의해 $\varphi_{-w}(0) = w$이고 $\varphi_{f(w)}(f(w)) = 0$이므로, $g : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $g(0) = 0$이다.

**(1)** $u = \varphi_w(z)$로 두면 $\varphi_{-w}(u) = z$이므로 $g(u) = \varphi_{f(w)}(f(z))$이다. 슈바르츠 보조정리의 (1)에 의해 $|g(u)| \le |u|$이고, 이것이 구하는 부등식이다.

**(2)** 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (5))과 $\varphi_a'(0) = 1 - |a|^2$, $\varphi_a'(a) = 1/(1 - |a|^2)$에 의해
$$
\begin{aligned}
g'(0) &= \varphi_{f(w)}'(f(w))\, f'(w)\, \varphi_{-w}'(0) \\
&= \frac{(1 - |w|^2) f'(w)}{1 - |f(w)|^2}
\end{aligned}
$$
이다. 슈바르츠 보조정리의 (1)에 의해 $|g'(0)| \le 1$이다. $w$를 $z$로 바꾸어 쓰면 (2)이다.

**(3)** $z \ne w$에서 (1)이 등식이면 $u = \varphi_w(z) \ne 0$이고 $|g(u)| = |u|$이다. 점 $w$에서 (2)가 등식이면 $|g'(0)| = 1$이다. 어느 경우나 슈바르츠 보조정리의 (2)에 의해 $g$는 절댓값이 $1$인 수를 곱하는 함수이고 $g \in \operatorname{Bih}(\mathbb{D})$이다. $f = \varphi_{-f(w)} \circ g \circ \varphi_w$이므로 $f \in \operatorname{Bih}(\mathbb{D})$이다.

거꾸로 $f \in \operatorname{Bih}(\mathbb{D})$라 하자. $f^{-1}$도 $\mathbb{D}$에서 $\mathbb{D}$로의 정칙함수이므로 $f^{-1}$과 점 $f(z)$, $f(w)$에 (1)을 쓰면 $\rho_{\mathbb{D}}(z, w) \le \rho_{\mathbb{D}}(f(z), f(w))$이고, $f$에 대한 (1)과 합하면 등식이다. 또 쌍정칙 함수의 (1)에 의해 $(f^{-1})'(f(z)) = 1/f'(z)$이므로 $f^{-1}$과 점 $f(z)$에 (2)를 쓰면
$$
\frac{1}{|f'(z)|(1 - |z|^2)} \le \frac{1}{1 - |f(z)|^2}
$$
이다. 이것은 (2)의 부등식을 뒤집은 것이므로 (2)는 등식이다.

**(4)의 (i)** $1 - \overline{z}w$는 $1 - \overline{w}z$의 켤레이므로 절댓값이 같고, $|z - w| = |w - z|$이다. $\rho_{\mathbb{D}}(z, w) = 0$인 것은 정확히 $|z - w| = 0$일 때이다.

**(4)의 (ii)** 분모가 모두 양수이고
$$
\begin{aligned}
&(s' + t)(1 + st) - (s + t)(1 + s't) \\
&\quad = (s' - s)(1 - t^2) \ge 0
\end{aligned}
$$
이므로 $\dfrac{s + t}{1 + st} \le \dfrac{s' + t}{1 + s't}$이다. 식은 $s$와 $t$를 바꾸어도 같으므로 마찬가지로 $\dfrac{s' + t}{1 + s't} \le \dfrac{s' + t'}{1 + s't'}$이다. 또 $(1 + s't') - (s' + t') = (1 - s')(1 - t') > 0$이므로 마지막 값은 $1$보다 작다.

**(4)의 (iii)** $u = \varphi_a(z)$, $v = \varphi_a(w)$로 두고 $x = |u|$, $y = |v|$라 하자. $\varphi_a \in \operatorname{Bih}(\mathbb{D})$이므로 (3)에 의해 $\rho_{\mathbb{D}}(z, w) = \rho_{\mathbb{D}}(u, v)$이고, 정의와 (i)에 의해 $x = \rho_{\mathbb{D}}(z, a)$, $y = \rho_{\mathbb{D}}(w, a) = \rho_{\mathbb{D}}(a, w)$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $0 < |1 - \overline{v}u| \le 1 + xy$이므로, 단위 원판의 쌍정칙 자기동형의 (2)에 의해
$$
\begin{aligned}
1 - \rho_{\mathbb{D}}(u, v)^2 &= \frac{(1 - x^2)(1 - y^2)}{|1 - \overline{v}u|^2} \\
&\ge \frac{(1 - x^2)(1 - y^2)}{(1 + xy)^2} \\
&= 1 - \Bigl(\frac{x + y}{1 + xy}\Bigr)^2
\end{aligned}
$$
이다. 마지막 등식은 $(1 + xy)^2 - (x + y)^2 = (1 - x^2)(1 - y^2)$에서 나온다. 그러므로 $\rho_{\mathbb{D}}(u, v)^2 \le \bigl((x + y)/(1 + xy)\bigr)^2$이고, 두 수가 $0$ 이상이므로 제곱을 떼어도 부등식이 성립한다.

**(4)의 (iv)** (iii)의 오른쪽은 분모가 $1$ 이상이므로 $\rho_{\mathbb{D}}(z, a) + \rho_{\mathbb{D}}(a, w)$ 이하이다. 이것과 (i), 그리고 $0 \le \rho_{\mathbb{D}}(z, w)$가 [[metric-space]]의 네 조건이다.

**(5)** $f(z)$, $0$과 점 $c$에 (4)의 (iii)을 쓰고, $s = \rho_{\mathbb{D}}(f(z), c)$, $s' = |z|$, $t = t' = |c|$로 (4)의 (ii)를 쓴다. (1)에 의해 $s = \rho_{\mathbb{D}}(f(z), f(0)) \le \rho_{\mathbb{D}}(z, 0) = s'$이므로
$$
\begin{aligned}
|f(z)| &= \rho_{\mathbb{D}}(f(z), 0) \\
&\le \frac{s + |c|}{1 + s|c|} \\
&\le \frac{|z| + |c|}{1 + |z||c|}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[보통 거리와의 비교]
$\rho_{\mathbb{D}}(1/2, 0) = 1/2$이고
$$
\rho_{\mathbb{D}}(4/5, 1/2) = \frac{3/10}{3/5} = \frac{1}{2}
$$
입니다. 보통 거리로는 $0$과 $1/2$ 사이가 $1/2$, $1/2$과 $4/5$ 사이가 $3/10$인데 $\rho_{\mathbb{D}}$로는 같습니다. $\rho_{\mathbb{D}}(4/5, 0) = 4/5$이고, (4)의 (iii)의 오른쪽도 $(1/2 + 1/2)/(1 + 1/4) = 4/5$입니다. 이 세 점에서는 (iii)이 등식입니다.
:::

:::example[제곱하는 함수]
$f(z) = z^2$이면
$$
\frac{z^2 - w^2}{1 - \overline{w}^2z^2} = \frac{z - w}{1 - \overline{w}z} \cdot \frac{z + w}{1 + \overline{w}z}
$$
이므로 $\rho_{\mathbb{D}}(z^2, w^2) = \rho_{\mathbb{D}}(z, w)\,\rho_{\mathbb{D}}(z, -w)$입니다. $\rho_{\mathbb{D}}(z, -w) < 1$이므로 $z \ne w$이면 (1)의 부등식이 엄격합니다. (2)는 $2|z|/(1 - |z|^4) \le 1/(1 - |z|^2)$, 곧 $2|z| \le 1 + |z|^2$입니다.
:::

:::counterexample[값이 원판을 벗어나는 함수]
$f(z) = 2z$는 $1/4$을 $1/2$로, $0$을 $0$으로 보냅니다. $\rho_{\mathbb{D}}(1/2, 0) = 1/2$은 $\rho_{\mathbb{D}}(1/4, 0) = 1/4$보다 큽니다. $f(3/4) = 3/2$이 $\mathbb{D}$에 들지 않으므로 정리의 가정을 만족하지 않습니다.
:::

:::counterexample[값이 단위원에 있는 상수함수]
모든 값이 $1$인 함수는 $|f(z)| \le 1$을 만족하지만 값이 $\mathbb{D}$에 들지 않습니다. 이때 (2)의 왼쪽은 분모가 $0$이고, (1)의 왼쪽도 정의되지 않습니다. 가정을 $|f(z)| \le 1$로 넓힐 수 없는 까닭입니다.
:::

## 확인 질문

:::check[$f : \mathbb{D} \to \mathbb{D}$가 정칙함수이고 $f(0) = 1/2$이면 $|f(1/2)|$은 얼마까지 커질 수 있습니까?]
(5)에 의해 $(1/2 + 1/2)/(1 + 1/4) = 4/5$ 이하입니다. $f = \varphi_{-1/2}$이면 $f(0) = 1/2$이고 $f(1/2) = 1/(5/4) = 4/5$이므로 이 값은 실제로 나옵니다.
:::

:::check[정칙함수 $f : \mathbb{D} \to \mathbb{D}$가 서로 다른 두 점 $p$, $q$를 움직이지 않으면 $f$는 무엇입니까?]
항등함수입니다. $g = \varphi_p \circ f \circ \varphi_{-p}$는 $0$과 $\varphi_p(q) \ne 0$을 움직이지 않습니다. 슈바르츠 보조정리의 (2)에 의해 $g(z) = \lambda z$이고 $\lambda = 1$입니다. 그래서 $f$도 항등함수입니다.
:::
