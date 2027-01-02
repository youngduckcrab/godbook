---
title: 구간 위의 소볼레프 공간
title_en: The Sobolev Space H¹ on an Interval
aliases: [일차원 소볼레프 공간, 구간 위의 H¹, 절대연속 꼴의 기본정리, Sobolev functions on an interval, fundamental theorem for weak derivatives]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "26A46"]
level: undergrad
summary: 유계 열린구간 위의 𝐇¹ 의 원소는 닫힌구간의 연속함수 하나로 정해지고 미적분의 기본정리와 부분적분이 그대로 성립한다는 것을 증명한다. 이 연속함수의 크기를 𝐇¹ 의 노름으로 어림하고, 약한 도함수를 적분해 원소를 만드는 방법을 준다.
requires: [weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, local-approximation-in-h1, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, square-integral-completion, connected-subsets-of-reals, fundamental-theorem-of-calculus-second-form, integration-by-parts, extreme-value-theorem, bounded-linear-operator]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Imbedding 절의 In ℝ 소절, 보조정리 sob_ftc (sobolev.tex:2952–2964)와 정리 sob_ader (sobolev.tex:2987–2996)"
    checked: original
    note: "출처의 정리는 유계가 아닐 수도 있는 구간과 일반 지수 p 에서, 원소가 거의 모든 점에서 연속함수와 같고 두 점에서의 값의 차가 약한 도함수의 적분이라고 말한다. (2)와 (3)은 유계 구간과 p = 2 인 경우이다. 출처의 보조정리는 적분의 순서를 바꾸어 증명하고, 이 항목은 콤팩트 집합 밖에서 0 인 연속함수에서 확인한 뒤 연속성으로 옮긴다."
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Theorem 2.3 (p.16)과 그 쓰임 (p.18)"
    checked: original
    note: "출처는 소볼레프 매장 정리를 증명 없이 적고, H¹((0,1)) 이 C([0,1]) 에 매장되므로 왼쪽 끝에서 값이 0 이라는 조건에 뜻이 있다고 적는다. (2)의 점에서의 값이 유계 범함수라는 것에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a < b$는 실수이고 $\Omega = (a, b) \subseteq \mathbb{R}$이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다. 변수가 하나이므로 [[weak-derivative|약한 도함수]] $\mathsf{D}_1 u$를 $\mathsf{D}u$로 쓴다. 연속함수 $f : [a, b] \to \mathbb{R}$를 $\Omega$로 제한한 함수는 $\mathcal{R}^2(\Omega)$의 원소이고, 그것이 주는 원소도 $J_\Omega f$로 쓴다. $a \le s \le t \le b$이면 $\chi_{(s, t)}$는 $(s, t)$의 지시함수를 $\Omega$로 제한한 것이고, $s = t$이면 영함수이다. $\mathbf{L}^2([a, b], \mathbb{R})$와 그 사상 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 것이다.

1. (두 공간의 비교) 모든 연속함수 $f : [a, b] \to \mathbb{R}$에서 $\Phi(Jf) = J_\Omega f$인 연속 사상 $\Phi : \mathbf{L}^2([a, b], \mathbb{R}) \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. $\Phi$는 내적을 보존하는 선형 전단사이다.
2. (연속함수로 읽기) $u \in \mathbf{H}^1(\Omega)$이면 $u = J_\Omega f$인 연속함수 $f : [a, b] \to \mathbb{R}$가 정확히 하나 있다. $a \le s \le t \le b$인 모든 $s$, $t$에서
   $$
   \begin{gathered}
   f(t) - f(s) = \langle \mathsf{D}u, J_\Omega\chi_{(s, t)} \rangle, \\
   |f(t) - f(s)| \le (t - s)^{1/2}\lVert \mathsf{D}u \rVert
   \end{gathered}
   $$
   이고
   $$
   \begin{aligned}
   \max_{[a, b]} |f| &\le (b - a)^{-1/2}\lVert u \rVert \\
   &\quad + (b - a)^{1/2}\lVert \mathsf{D}u \rVert
   \end{aligned}
   $$
   이다. 따라서 $t \in [a, b]$마다 $u$를 $f(t)$로 보내는 사상은 $\mathbf{H}^1(\Omega)$ 위의 유계 범함수이다.
3. (적분해서 만들기) $w \in \mathbf{L}^2(\Omega)$이고 $\alpha$가 실수라 하자. $t \in [a, b]$에서
   $$
   f(t) = \alpha + \langle w, J_\Omega\chi_{(a, t)} \rangle
   $$
   로 정한 $f$는 연속이고 $J_\Omega f \in \mathbf{H}^1(\Omega)$이며 $\mathsf{D}(J_\Omega f) = w$이고 $f(a) = \alpha$이다.
4. (부분적분) $u, v \in \mathbf{H}^1(\Omega)$이고 $f$와 $g$가 각각 $u$와 $v$에서 (2)로 정해지는 연속함수이면
   $$
   \begin{aligned}
   &\langle \mathsf{D}u, v \rangle + \langle u, \mathsf{D}v \rangle \\
   &\quad = f(b)g(b) - f(a)g(a)
   \end{aligned}
   $$
   이다.
5. (약한 도함수가 연속인 경우) $u \in \mathbf{H}^1(\Omega)$이고 $f$가 (2)의 연속함수라 하자. 연속함수 $h : [a, b] \to \mathbb{R}$가 $\mathsf{D}u = J_\Omega h$를 만족하면 $f$는 $[a, b]$에서 연속미분가능하고 $f' = h$이다.
6. (조밀성) $[a, b]$에서 연속미분가능한 함수 $f$가 주는 원소 $J_\Omega f$ 전체는 $\mathbf{H}^1(\Omega)$에서 조밀하다.
:::

:::english
Let $a < b$ be real numbers and $\Omega = (a, b) \subseteq \mathbb{R}$. The notations $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ are as in the entry on the space $\mathbf{L}^2$ of an open set, and $\mathbf{H}^1(\Omega)$ as in the entry on the Sobolev space. Since there is one variable, we write $\mathsf{D}u$ for the weak derivative $\mathsf{D}_1 u$. The restriction to $\Omega$ of a continuous function $f : [a, b] \to \mathbb{R}$ is an element of $\mathcal{R}^2(\Omega)$, and we also write $J_\Omega f$ for the element it gives. For $a \le s \le t \le b$, $\chi_{(s, t)}$ is the restriction to $\Omega$ of the indicator function of $(s, t)$, which is the zero function when $s = t$. The space $\mathbf{L}^2([a, b], \mathbb{R})$ and its map $J$ are as in the entry on the completion of the space of continuous functions with the integral inner product.

1. (Comparison of two spaces) There is exactly one continuous map $\Phi : \mathbf{L}^2([a, b], \mathbb{R}) \to \mathbf{L}^2(\Omega)$ with $\Phi(Jf) = J_\Omega f$ for all continuous $f : [a, b] \to \mathbb{R}$. It is a linear bijection preserving the inner product.
2. (Reading elements as continuous functions) If $u \in \mathbf{H}^1(\Omega)$, there is exactly one continuous function $f : [a, b] \to \mathbb{R}$ with $u = J_\Omega f$. For all $s$, $t$ with $a \le s \le t \le b$
   $$
   \begin{gathered}
   f(t) - f(s) = \langle \mathsf{D}u, J_\Omega\chi_{(s, t)} \rangle, \\
   |f(t) - f(s)| \le (t - s)^{1/2}\lVert \mathsf{D}u \rVert
   \end{gathered}
   $$
   and
   $$
   \begin{aligned}
   \max_{[a, b]} |f| &\le (b - a)^{-1/2}\lVert u \rVert \\
   &\quad + (b - a)^{1/2}\lVert \mathsf{D}u \rVert.
   \end{aligned}
   $$
   Hence for each $t \in [a, b]$ the map sending $u$ to $f(t)$ is a bounded functional on $\mathbf{H}^1(\Omega)$.
3. (Construction by integration) Let $w \in \mathbf{L}^2(\Omega)$ and let $\alpha$ be a real number. The function $f$ given for $t \in [a, b]$ by
   $$
   f(t) = \alpha + \langle w, J_\Omega\chi_{(a, t)} \rangle
   $$
   is continuous, $J_\Omega f \in \mathbf{H}^1(\Omega)$, $\mathsf{D}(J_\Omega f) = w$ and $f(a) = \alpha$.
4. (Integration by parts) If $u, v \in \mathbf{H}^1(\Omega)$ and $f$ and $g$ are the continuous functions determined by $u$ and $v$ in (2), then
   $$
   \begin{aligned}
   &\langle \mathsf{D}u, v \rangle + \langle u, \mathsf{D}v \rangle \\
   &\quad = f(b)g(b) - f(a)g(a).
   \end{aligned}
   $$
5. (Continuous weak derivative) Let $u \in \mathbf{H}^1(\Omega)$ and let $f$ be the continuous function in (2). If a continuous function $h : [a, b] \to \mathbb{R}$ satisfies $\mathsf{D}u = J_\Omega h$, then $f$ is continuously differentiable on $[a, b]$ and $f' = h$.
6. (Density) The set of all elements $J_\Omega f$ given by functions $f$ continuously differentiable on $[a, b]$ is dense in $\mathbf{H}^1(\Omega)$.
:::

## 직관

직선 위에서는 두 점 사이를 지나는 길이 하나뿐입니다. 그래서 기울기를 모두 더하면 두 점의 높이 차이가 정해집니다. 기울기가 점마다의 값이 아니라 $\mathbf{L}^2$의 원소로만 주어져도 구간에서의 합은 내적 $\langle \mathsf{D}u, J_\Omega\chi_{(s,t)} \rangle$로 잴 수 있습니다.

기울기의 제곱의 합이 유한하면 짧은 구간에서 높이가 크게 바뀔 수 없습니다. 길이가 $\ell$인 구간에서 높이를 $d$만큼 바꾸려면 기울기의 제곱의 적분이 적어도 $d^2/\ell$이어야 합니다. 뛰는 함수는 길이 $0$에서 높이를 바꾸므로 $\mathbf{H}^1(\Omega)$에 들 수 없습니다.

평면에서는 사정이 다릅니다. 한 점을 비켜 가는 길이 많아서, 에너지가 유한한데도 한 점에서 한없이 높아지는 모양이 있습니다.

## 증명

:::idea
적분해서 만든 $f$의 약한 도함수가 $w$라는 (3)을 먼저 보인다. 그러면 $u$와, $\mathsf{D}u$를 적분해서 만든 원소의 차는 약한 기울기가 $0$이므로 상수이다.
:::

:::hint
(3)의 식 $\langle J_\Omega f, J_\Omega\varphi' \rangle = -\langle w, J_\Omega\varphi \rangle$의 두 쪽은 $w$에 대하여 연속이다. $w$가 $C_c(\Omega)$의 함수가 주는 원소일 때만 확인하면 된다.
:::

:::proof
연속함수 $f : [a, b] \to \mathbb{R}$는 유계이고, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (iv)에 의해 $\int_\Omega f = \int_a^b f$이다. $J_\Omega\chi_{(s, t)}$의 노름은 $(t - s)^{1/2}$이다.

**(1).** $f$를 $J_\Omega f$로 보내는 선형사상은 적분 내적을 보존한다. 적분 내적의 완비화의 (4)에 의해 $\Phi$가 정확히 하나 있고, 조밀한 부분집합에서 내적을 보존하는 연속 선형사상이므로 전체에서도 보존한다. 따라서 $\Phi$의 상은 완비이고 $\mathbf{L}^2(\Omega)$에서 닫혀 있다. $\varphi \in C_c(\Omega)$를 두 끝점에서 $0$으로 늘이면 $[a, b]$ 위의 연속함수이므로 상은 조밀하다. 곧 $\Phi$는 전사이다.

**(3).** $a \le s \le t \le b$이면 $\chi_{(a, t)} - \chi_{(a, s)}$는 $s$ 말고는 $\chi_{(s, t)}$와 같으므로 $f(t) - f(s) = \langle w, J_\Omega\chi_{(s, t)} \rangle$이고
$$
|f(t) - f(s)| \le (t - s)^{1/2}\lVert w \rVert
$$
이다. 그래서 $f$는 연속이다. $\varphi \in C_c^1(\Omega)$라 하자. $f = \alpha + f_w$로 쓰면 $f_w$는 $w$에 대하여 선형이고 $|f_w| \le (b - a)^{1/2}\lVert w \rVert$이므로, 식
$$
\langle J_\Omega f, J_\Omega\varphi' \rangle = -\langle w, J_\Omega\varphi \rangle
$$
의 두 쪽은 $w$에 대하여 연속이다. $w = J_\Omega h$이고 $h \in C_c(\Omega)$이면, $h$를 두 끝점에서 $0$으로 늘인 연속함수도 $h$로 쓸 때 $f(t) = \alpha + \int_a^t h$이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $f$는 연속미분가능하고 $f' = h$이다. 이때 식은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)이다. 이런 $w$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로 모든 $w$에서 식이 성립한다.

**(2).** $w = \mathsf{D}u$와 $\alpha = 0$으로 (3)의 함수 $f_0$을 만들면 $\mathsf{D}(u - J_\Omega f_0) = 0$이다. $\Omega$는 연결이고 유계이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $u - J_\Omega f_0 = J_\Omega c$인 실수 $c$가 있다. $f = f_0 + c$로 둔다. 같은 원소를 주는 두 연속함수는 열린집합에서 제곱적분가능한 함수의 (2)에 의해 $\Omega$에서 같고, 연속이므로 두 끝점에서도 같다. 첫 두 식은 (3)의 증명에서 보았다. $|f|$가 $[a, b]$에서 가장 작은 점을 $s$라 하면 $(b - a)f(s)^2 \le \int_a^b f^2 = \lVert u \rVert^2$이므로 $|f(s)| \le (b - a)^{-1/2}\lVert u \rVert$이고, 둘째 식을 더하면 셋째 식이다. $f$는 $u$에 대하여 선형이므로 마지막 문장이 나온다.

**(6).** $u \in \mathbf{H}^1(\Omega)$의 연속함수를 $f$라 하고 $\eta > 0$이라 하자. $\lVert \mathsf{D}u - J_\Omega h \rVert < \eta$인 $h \in C_c(\Omega)$를 잡고 $f_1(t) = f(a) + \int_a^t h$로 둔다. $f_1$은 $[a, b]$에서 연속미분가능하고, (2)에 의해 $|f - f_1| \le (b - a)^{1/2}\eta$이므로
$$
\lVert u - J_\Omega f_1 \rVert_{\mathbf{H}^1}^2 \le (b - a)^2\eta^2 + \eta^2
$$
이다.

**(4).** (2)에 의해 식의 두 쪽은 $u$와 $v$에 대하여 $\mathbf{H}^1(\Omega)$의 노름으로 연속이다. (6)에 의해 $f$와 $g$가 $[a, b]$에서 연속미분가능할 때만 확인하면 되고, 이때는 [[integration-by-parts|부분적분]]의 (1)이다.

**(5).** (2)에 의해 모든 $t \in [a, b]$에서 $f(t) = f(a) + \int_a^t h$이다. 미적분의 기본정리 (둘째 꼴)의 (4)를 쓴다.
:::

## 예시와 반례

:::example[뾰족한 정도의 한계]
$\Omega = (0, 1)$이고 $f(x) = x^\gamma$, $\gamma > 0$이라 합시다. $\gamma > \frac{1}{2}$이면 $f'(x)^2 = \gamma^2x^{2\gamma - 2}$의 적분은 $\gamma^2/(2\gamma - 1)$이고 $J_\Omega f \in \mathbf{H}^1(\Omega)$입니다. $\gamma \le \frac{1}{2}$이면 이 적분이 $\infty$이므로 $\mathbf{H}^1(\Omega)$의 원소가 아닙니다. $\gamma = \frac{1}{2}$일 때 $f$는 $|f(t) - f(s)| \le |t - s|^{1/2}$을 만족하는데도 그렇습니다. (2)의 어림은 필요한 조건일 뿐이고 충분한 조건이 아닙니다.
:::

:::example[부분적분으로 재기]
$\Omega = (0, 1)$이고 $f(x) = |x - \frac{1}{2}|$, $g(x) = x$라 합시다. $\mathsf{D}u$는 $\frac{1}{2}$의 왼쪽에서 $-1$, 오른쪽에서 $1$인 함수가 줍니다. $\langle \mathsf{D}u, v \rangle = -\frac{1}{8} + \frac{3}{8} = \frac{1}{4}$이고 $\langle u, \mathsf{D}v \rangle = \int_0^1 |x - \frac{1}{2}|\,dx = \frac{1}{4}$이므로 합은 $\frac{1}{2} = f(1)g(1) - f(0)g(0)$입니다.
:::

:::counterexample[평면에서는 연속함수로 읽을 수 없는 원소가 있다]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $x \ne 0$에서 $f(x) = \ln(1 + \ln(1/\lVert x \rVert))$라 합시다. 기울기의 제곱의 적분은 $s = \ln(1/\rho)$로 바꾸면
$$
\begin{aligned}
&2\pi\int_0^1 \frac{d\rho}{\rho(1 + \ln(1/\rho))^2} \\
&\quad = 2\pi\int_0^\infty \frac{ds}{(1 + s)^2} = 2\pi
\end{aligned}
$$
이고 $f^2$의 적분도 유한하므로, 이미 아는 함수의 약한 도함수의 (3)의 (ii)에 의해 $J_\Omega f \in \mathbf{H}^1(\Omega)$입니다. 이 원소를 주는 연속함수가 $\Omega$에 있다면 $0$이 아닌 점에서 $f$와 같아야 하는데, $f$는 $0$의 둘레에서 유계가 아니므로 그런 함수는 없습니다.
:::

## 확인 질문

:::check[$f(a) = 0$이면 $\lVert u \rVert$를 $\lVert \mathsf{D}u \rVert$만으로 어림할 수 있는가?]
그렇습니다. (2)에 의해 $f(t)^2 \le (t - a)\lVert \mathsf{D}u \rVert^2$이고, 적분하면 $\lVert u \rVert^2 \le \frac{(b - a)^2}{2}\lVert \mathsf{D}u \rVert^2$입니다. $f(a) = 0$이 없으면 상수함수 때문에 이런 어림이 없습니다.
:::

:::check[(2)의 최댓값의 어림에서 등호가 성립하는 원소가 있는가?]
있습니다. $f = 1$이면 $\lVert u \rVert = (b - a)^{1/2}$이고 $\mathsf{D}u = 0$이므로 오른쪽은 $1$이고 왼쪽도 $1$입니다.
:::
