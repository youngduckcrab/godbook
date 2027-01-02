---
title: 구간의 일차 유한요소
title_en: Linear Finite Elements on an Interval
aliases: [조각마다 일차인 유한요소, 유한요소법의 첫 예, 모자 함수, linear finite elements, hat functions, piecewise linear finite element method]
kind: theorem
field: partial-differential-equations
msc: ["65N30", "65L60", "34B05"]
level: undergrad
summary: "구간을 잘게 나누고 조각마다 일차인 연속함수의 공간에서 푸아송 방정식을 풀면 삼중대각 연립방정식이 나온다. 그 답은 나눈 점에서 참된 해와 정확히 같고, 오차는 가장 긴 조각의 길이와 그 제곱에 비례하는 양으로 눌린다."
requires: [weak-solution-of-the-dirichlet-problem, galerkin-method-and-cea-lemma, sobolev-functions-on-an-interval, vanishing-boundary-values-criterion, poincare-friedrichs-inequality, sobolev-space-h1-zero, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, span-and-independence-over-a-field]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "1 Overview of the finite element method, 1.1–1.4 (pp.3–9)"
    checked: original
    note: "출처는 왼쪽 끝에서 값이 0 이고 오른쪽 끝에서 도함수가 0 인 문제를 다루고, 조각마다 일차인 함수의 공간, 모자 함수의 기저, 두 노름의 오차의 어림을 차례로 얻는다. 나눈 점에서 값이 같은 꺾은선 함수와의 차이를 롤의 정리로 어림하므로, 이 항목의 h/π 자리에 h/√2 이 온다. 이 항목은 두 끝에서 값이 0 인 문제로 바꾸고 조각마다 푸앵카레–프리드릭스 부등식을 쓴다. 1.4 는 모자 함수로 만든 행렬이 삼중대각이고 조각마다 1/h_k 과 −1/h_k 을 더해 얻어진다는 것을 적으며, (1)의 연립방정식의 계수와 같다."
  - ref: clason-finite-element-methods
    loc: "3 Galerkin approach for elliptic problems, Lemma 3.4 와 증명 (pp.27–28)"
    checked: original
    note: "더 약한 노름의 오차를 수반 문제의 해로 어림하는 일반의 정리이다. 이 항목의 (3)의 둘째 부등식은 같은 종류의 결과이지만, 오차가 나눈 점에서 0 이라는 것을 써서 수반 문제 없이 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega = (0, 1)$이고, 실수 위의 공간 $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이며, 변수가 하나이므로 [[weak-derivative|약한 도함수]] $\mathsf{D}_1u$를 $\mathsf{D}u$로 쓴다. $f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], 곧 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle$인 하나뿐인 원소이다. $f_u : [0, 1] \to \mathbb{R}$는 $u$를 주는 연속함수이다([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)).

**나누기와 공간.** $N$은 자연수이고 $0 = x_0 < x_1 < \dots < x_N = 1$이라 하자. $h_i = x_i - x_{i-1}$로 쓰고 $h_1, \dots, h_N$ 가운데 가장 큰 것을 $h$라 한다. $[0, 1]$에서 연속이고 모든 $[x_{i-1}, x_i]$에서 일차식이며(상수도 일차식이라 하자) $w(0) = w(1) = 0$인 함수 $w$ 전체의 집합을 $W$로, $w \in W$가 주는 원소 $J_\Omega w$ 전체의 집합을 $V_h$로 쓴다. $1 \le i \le N - 1$일 때 $\varphi_i \in W$를 $\varphi_i(x_i) = 1$이고 $l \ne i$이면 $\varphi_i(x_l) = 0$인 함수로 정하고 **모자 함수**(hat function)라 한다.

다음이 성립한다.

1. (연립방정식) $V_h$는 $\mathbf{H}^1_0(\Omega)$의 $N - 1$차원 부분공간이고 $J_\Omega\varphi_1, \dots, J_\Omega\varphi_{N-1}$은 그 기저이다. 모든 $v \in V_h$에서 $\langle \mathsf{D}v, \mathsf{D}u_h \rangle = \langle v, f \rangle$인 $u_h \in V_h$가 정확히 하나 있다. $z_0 = z_N = 0$이고 $z_1, \dots, z_{N-1}$이 실수일 때 $u_h = \sum_{i=1}^{N-1} z_iJ_\Omega\varphi_i$인 것은 정확히 $1 \le i \le N - 1$인 모든 $i$에서
   $$
   \begin{aligned}
   &\frac{z_i - z_{i-1}}{h_i} - \frac{z_{i+1} - z_i}{h_{i+1}} \\
   &\quad = \langle J_\Omega\varphi_i, f \rangle
   \end{aligned}
   $$
   일 때이다.
2. (나눈 점에서 정확하다) 모든 $i$에서 $z_i = f_u(x_i)$이다. 곧 $u_h$는 나눈 점에서 $f_u$와 값이 같은 $W$의 함수가 주는 원소이다.
3. (오차)
   $$
   \begin{aligned}
   \lVert \mathsf{D}(u - u_h) \rVert &\le \frac{h}{\pi}\lVert f \rVert, \\
   \lVert u - u_h \rVert &\le \frac{h}{\pi}\lVert \mathsf{D}(u - u_h) \rVert \\
   &\le \Bigl(\frac{h}{\pi}\Bigr)^2\lVert f \rVert
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega = (0, 1)$. The real spaces $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$ and the map $J_\Omega$ are as in their entries, and since there is one variable the weak derivative $\mathsf{D}_1u$ is written $\mathsf{D}u$. Let $f \in \mathbf{L}^2(\Omega)$ and let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = f$, that is, the only element with $\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle$ for all $v \in \mathbf{H}^1_0(\Omega)$. Let $f_u : [0, 1] \to \mathbb{R}$ be the continuous function that gives $u$ (part (2) of the entry on Sobolev functions on an interval).

**Mesh and space.** Let $N$ be a natural number and $0 = x_0 < x_1 < \dots < x_N = 1$. Write $h_i = x_i - x_{i-1}$ and let $h$ be the largest of $h_1, \dots, h_N$. Let $W$ be the set of all functions $w$ that are continuous on $[0, 1]$, of degree at most one on every $[x_{i-1}, x_i]$, and satisfy $w(0) = w(1) = 0$, and let $V_h$ be the set of all elements $J_\Omega w$ with $w \in W$. For $1 \le i \le N - 1$ let $\varphi_i \in W$ be the function with $\varphi_i(x_i) = 1$ and $\varphi_i(x_l) = 0$ for $l \ne i$; it is called a **hat function**.

The following hold.

1. (System of equations) $V_h$ is an $(N - 1)$-dimensional subspace of $\mathbf{H}^1_0(\Omega)$ and $J_\Omega\varphi_1, \dots, J_\Omega\varphi_{N-1}$ is a basis of it. There is exactly one $u_h \in V_h$ with $\langle \mathsf{D}v, \mathsf{D}u_h \rangle = \langle v, f \rangle$ for all $v \in V_h$. If $z_0 = z_N = 0$ and $z_1, \dots, z_{N-1}$ are real, then $u_h = \sum_{i=1}^{N-1} z_iJ_\Omega\varphi_i$ exactly when for all $i$ with $1 \le i \le N - 1$
   $$
   \begin{aligned}
   &\frac{z_i - z_{i-1}}{h_i} - \frac{z_{i+1} - z_i}{h_{i+1}} \\
   &\quad = \langle J_\Omega\varphi_i, f \rangle
   \end{aligned} .
   $$
2. (Exact at the nodes) $z_i = f_u(x_i)$ for all $i$. That is, $u_h$ is the element given by the function in $W$ that has the same values as $f_u$ at the nodes.
3. (Error) We have
   $$
   \begin{aligned}
   \lVert \mathsf{D}(u - u_h) \rVert &\le \frac{h}{\pi}\lVert f \rVert, \\
   \lVert u - u_h \rVert &\le \frac{h}{\pi}\lVert \mathsf{D}(u - u_h) \rVert \\
   &\le \Bigl(\frac{h}{\pi}\Bigr)^2\lVert f \rVert .
   \end{aligned}
   $$
:::

## 직관

약한 해가 있다는 정리는 해를 계산해 주지 않습니다. 계산하려면 유한 개의 수로 줄여야 합니다. 여기서는 구간을 잘게 나누고, 나눈 점에서의 높이 $z_i$만 미지수로 둡니다. 점 사이는 선분으로 잇습니다. 꺾인 함수는 두 번 미분할 수 없지만 $\mathbf{H}^1_0(\Omega)$의 원소를 주므로 약한 꼴의 방정식에 그대로 넣을 수 있습니다.

모자 함수는 이웃한 것끼리만 겹칩니다. 그래서 $i$번째 식에는 $z_{i-1}$, $z_i$, $z_{i+1}$만 나옵니다. 왼쪽은 $x_i$에서 꺾인 정도이고 오른쪽은 $x_i$ 둘레의 힘을 모은 것입니다.

(2)는 변수가 하나이고 방정식이 $-\operatorname{lap} u = f$일 때의 행운입니다. 모자 함수의 도함수는 조각마다 상수이므로, 그것과 $\mathsf{D}u$의 내적에는 나눈 점에서의 $f_u$의 값만 남습니다.

## 증명

:::idea
$\langle \mathsf{D}(J_\Omega\varphi_i), \mathsf{D}u \rangle$를 나눈 점에서의 $f_u$의 값으로 적으면 (2)가 바로 나온다. 그러면 오차는 조각마다 두 끝에서 $0$이므로 조각마다 푸앵카레–프리드릭스 부등식을 쓸 수 있다.
:::

:::hint
$\mathsf{D}(J_\Omega\varphi_i)$를 두 구간의 지시함수로 적고, 구간 위의 소볼레프 공간의 (2)의 $f_u(t) - f_u(s) = \langle \mathsf{D}u, J_\Omega\chi_{(s, t)} \rangle$를 써라.
:::

:::hint
$e = u - u_h$일 때 $\lVert \mathsf{D}e \rVert^2 = \langle e, f \rangle$인가?
:::

:::proof
$a < b$가 $[0, 1]$의 점일 때 $\chi_{(a, b)}$는 $(a, b)$의 지시함수를 $\Omega$로 제한한 것이다.

**(1).** $w \in W$이면 $w$는 연속이고 $\{x_1, \dots, x_{N-1}\}$ 밖에서 연속미분가능하며 도함수가 유계이고 두 끝에서 $0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고
$$
\begin{aligned}
&\mathsf{D}(J_\Omega w) \\
&\ = \sum_{i=1}^{N} \frac{w(x_i) - w(x_{i-1})}{h_i}\,J_\Omega\chi_{(x_{i-1}, x_i)}
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $w$는 나눈 점에서의 값으로 정해지므로 $w = \sum_{i=1}^{N-1} w(x_i)\varphi_i$이다. $\sum_{i=1}^{N-1} z_iJ_\Omega\varphi_i = 0$이면 연속함수 $\sum_{i=1}^{N-1} z_i\varphi_i$가 영함수이고($\mathbf{L}^2$의 원소를 주는 연속함수는 하나이다) $x_i$에서의 값을 보면 $z_i = 0$이다. 따라서 모자 함수가 주는 원소들은 $V_h$의 기저이다.

[[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$는 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$로 힐베르트 공간이고, 이 내적은 상수 $1$로 유계이고 상수 $1$로 강압적인 쌍선형 형식이다. $N = 1$이면 $V_h = \{0\}$이고 $u_h = 0$이며 식은 없다. $N \ge 2$이면 [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]의 (5)에 의해 $V_h$는 닫힌 부분공간이고, 그 항목의 (1)에 의해 $u_h$는 정확히 하나 있다. $v$에 대한 등식은 기저에서 확인하면 충분하다. $w = \sum_{l=1}^{N-1} z_l\varphi_l$이면 $w(x_l) = z_l$이고, (가)에 의해 $\mathsf{D}(J_\Omega\varphi_i) = \frac{1}{h_i}J_\Omega\chi_{(x_{i-1}, x_i)} - \frac{1}{h_{i+1}}J_\Omega\chi_{(x_i, x_{i+1})}$이므로
$$
\begin{aligned}
&\langle \mathsf{D}(J_\Omega\varphi_i), \mathsf{D}(J_\Omega w) \rangle \\
&\quad = \frac{z_i - z_{i-1}}{h_i} - \frac{z_{i+1} - z_i}{h_{i+1}}
\end{aligned}
$$
이다. 이것이 $\langle J_\Omega\varphi_i, f \rangle$와 같다는 것이 (1)의 식이다.

**(2).** 구간 위의 소볼레프 공간의 (2)에 의해 $\langle \mathsf{D}u, J_\Omega\chi_{(x_{i-1}, x_i)} \rangle = f_u(x_i) - f_u(x_{i-1})$이다. 따라서 $1 \le i \le N - 1$일 때
$$
\begin{aligned}
&\langle J_\Omega\varphi_i, f \rangle = \langle \mathsf{D}(J_\Omega\varphi_i), \mathsf{D}u \rangle \\
&\quad = \frac{f_u(x_i) - f_u(x_{i-1})}{h_i} \\
&\qquad - \frac{f_u(x_{i+1}) - f_u(x_i)}{h_{i+1}}
\end{aligned}
$$
이다. 경계에서 0 인 연속함수의 (3)에 의해 $f_u(x_0) = f_u(x_N) = 0$이므로 $z_i = f_u(x_i)$는 (1)의 식을 모두 만족하고, $u_h$와 기저에 대한 계수는 하나뿐이다.

**(3).** $e = u - u_h$라 하자. $e$를 주는 연속함수를 $f_e$라 하면 (2)에 의해 모든 $i$에서 $f_e(x_i) = 0$이다. $I_i = (x_{i-1}, x_i)$라 하자. $\operatorname{res}_{I_i}e \in \mathbf{H}^1(I_i)$를 주는 연속함수는 $f_e$의 제한이고 두 끝에서 $0$이므로, 경계에서 0 인 연속함수의 (3)에 의해 $\operatorname{res}_{I_i}e \in \mathbf{H}^1_0(I_i)$이다. 푸앵카레–프리드릭스 부등식의 (1)에 의해
$$
\begin{aligned}
\lVert \operatorname{res}_{I_i}e \rVert &\le \frac{h_i}{\pi}\lVert \mathsf{D}(\operatorname{res}_{I_i}e) \rVert \\
&\le \frac{h}{\pi}\lVert \operatorname{res}_{I_i}(\mathsf{D}e) \rVert
\end{aligned}
$$
이다. 제곱해 $i$에 대하여 더하면 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $\lVert e \rVert \le \frac{h}{\pi}\lVert \mathsf{D}e \rVert$이다.

$u_h \in V_h$이므로 갤러킨 직교성에 의해 $\langle \mathsf{D}u_h, \mathsf{D}e \rangle = 0$이다. 따라서
$$
\begin{aligned}
\lVert \mathsf{D}e \rVert^2 &= \langle \mathsf{D}e, \mathsf{D}u \rangle = \langle e, f \rangle \\
&\le \lVert e \rVert\lVert f \rVert \\
&\le \frac{h}{\pi}\lVert \mathsf{D}e \rVert\lVert f \rVert
\end{aligned}
$$
이다. $\mathsf{D}e = 0$이면 보일 것이 없고, 아니면 $\lVert \mathsf{D}e \rVert$로 나눈다.
:::

## 예시와 반례

:::example[힘이 상수인 경우]
$f = J_\Omega1$이고 구간을 $N$등분해 $h = \frac{1}{N}$이라 합시다. $\int_0^1 \varphi_i = h$이므로 식은 $-z_{i-1} + 2z_i - z_{i+1} = h^2$입니다. $z_i = \frac{1}{2}x_i(1 - x_i)$가 해이고, 이것은 $f_u(x) = \frac{1}{2}x(1 - x)$의 값입니다.

$N = 2$이면 $z_1 = \frac{1}{8}$입니다. $\lVert \mathsf{D}u \rVert^2 = \frac{1}{12}$, $\lVert \mathsf{D}u_h \rVert^2 = \frac{1}{16}$이고 오차의 도함수는 $\mathsf{D}u_h$와 직교하므로 $\lVert \mathsf{D}(u - u_h) \rVert^2 = \frac{1}{48} \approx 0.0208$입니다. (3)이 주는 한계는 $\frac{1}{4\pi^2} \approx 0.0253$입니다.
:::

:::example[상수를 더 좋게 할 수 없는 경우]
$N = 1$이면 $V_h = \{0\}$이고 $u_h = 0$, $h = 1$입니다. $f$가 $\sin(\pi x)$가 주는 원소이면 $u$는 $\pi^{-2}\sin(\pi x)$가 주는 원소이므로 $\lVert \mathsf{D}u \rVert = \frac{1}{\pi}\lVert f \rVert$, $\lVert u \rVert = \frac{1}{\pi^2}\lVert f \rVert$입니다. (3)의 부등식이 모두 등식이 됩니다. $N$등분에서는 $\sin(N\pi x)$가 같은 일을 합니다. 이 함수는 모든 나눈 점에서 $0$이므로 $u_h = 0$입니다.
:::

:::counterexample[영차항이 있는 방정식]
$-\operatorname{lap} u + u = f$에서는 (2)가 성립하지 않습니다. $f = J_\Omega1$이면 해는 $1 - \frac{\cosh(x - 1/2)}{\cosh(1/2)}$이고 가운데에서의 값은 $1 - \frac{1}{\cosh(1/2)} \approx 0.1132$입니다. $N = 2$, $x_1 = \frac{1}{2}$인 갤러킨 근사는 $\bigl(4 + \frac{1}{3}\bigr)z_1 = \frac{1}{2}$에서 $z_1 = \frac{3}{26} \approx 0.1154$입니다. 두 값은 다릅니다. 영차항이 들어가면 나눈 점에서의 값만으로 내적을 적을 수 없습니다.
:::

## 확인 질문

:::check[$f$가 연속함수가 주는 원소가 아니어도 (3)이 성립하는가?]
그렇습니다. $f$는 $\mathbf{L}^2(\Omega)$의 아무 원소입니다. 증명에서 $f_u$가 두 번 미분가능하다는 것을 쓰지 않았습니다.
:::

:::check[나눈 점을 하나 더 넣으면 오차 $\lVert \mathsf{D}(u - u_h) \rVert$가 커질 수 있는가?]
없습니다. 점을 더하면 공간 $V_h$가 커지고, 갤러킨 방법과 세아의 보조정리의 (3)의 (i)에 의해 $u_h$는 $V_h$에서 이 오차를 가장 작게 하는 원소입니다.
:::

:::check[$N$을 두 배로 늘려 등분하면 (3)의 두 한계는 얼마나 줄어드는가?]
$h$가 절반이 되므로 도함수의 오차의 한계는 절반, 오차의 한계는 $\frac{1}{4}$이 됩니다.
:::
