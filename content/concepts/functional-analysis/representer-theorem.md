---
title: 표현자 정리
title_en: Representer Theorem
aliases: [representer theorem, 재생핵 힐베르트 공간에서의 최소화]
kind: theorem
field: functional-analysis
msc: ["46E22", "68T05"]
level: undergrad
summary: 유한 개의 점에서의 값과 노름만으로 정해지는 목적함수는, 노름에 관하여 순증가이면 최소점을 그 점들에서의 커널 함수의 일차결합에서만 갖는다. 무한차원의 최소화가 계수 유한 개의 최소화로 바뀐다.
requires: [positive-semidefinite-kernel, reproducing-kernel-hilbert-space, moore-aronszajn-theorem, orthogonal-decomposition-of-a-hilbert-space, orthogonal-vectors, norm-in-inner-product-space, derivative-and-monotonicity, matrix-vector-product, standard-inner-product, quadratic-form]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.5절 Learning using kernels, Theorem 23 (representer theorem) (p.120)과 증명 (p.121); Example 14 의 계수에 관한 말 (p.122)"
    checked: original
    note: "증명의 생각(커널 함수의 생성과 그 직교 여공간으로 나누기)이 출처와 같다. 출처는 정규화 항이 노름의 제곱에 관하여 순증가라고 둔다. 여기서는 노름의 함수로 쓰고, 순증가가 아니라 단조증가이기만 할 때 남는 주장을 (2)로 나누어 적는다. 첫째 확인 질문은 커널 행렬의 영공간의 벡터를 더할 수 있어 계수가 하나로 정해지지 않는다는 출처 p.122 의 말과 같은 발상이다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Reproducing/Basic.lean:280–310 (apply_eq_zero_of_mem_orthogonal_span_kerFun, mem_topologicalClosure_span_kerFun)"
    checked: original
    note: "그 정리는 점의 집합이 유한하지 않아도 되게 생성의 폐포로 적는다. 점이 유한 개이면 생성이 닫혀 있어 (3)이 된다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. 커널 행렬은 [[positive-semidefinite-kernel|양의 준정부호 커널]], 재생 커널과 $k_x$는 [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 것이다. 단조증가와 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.

$H$가 집합 $X$ 위의 재생핵 힐베르트 공간이고 $k$가 그 재생 커널이라 하자. $n$이 자연수이고 $x_1, \dots, x_n \in X$라 하자. 같은 점이 되풀이되어도 된다. $S = \operatorname{span}_{\mathbb{R}} \{k_{x_1}, \dots, k_{x_n}\}$이라 하고, $P : H \to H$가 $S$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]이라 하자. $f \in H$의 값의 벡터를
$$
\operatorname{ev}(f) = (f(x_1), \dots, f(x_n)) \in \mathbb{R}^n
$$
으로 쓴다.

1. (사영은 값을 바꾸지 않는다) 모든 $f \in H$에서 $\operatorname{ev}(Pf) = \operatorname{ev}(f)$이고 $\lVert Pf \rVert_H \le \lVert f \rVert_H$이다. 등호가 성립하는 것은 정확히 $f \in S$일 때이다.

$D$가 $\mathbb{R}^n$의 부분집합, $\Psi : D \to \mathbb{R}$가 함수, $g$가 $0$ 이상인 실수 전체의 집합에서 $\mathbb{R}$로 가는 함수라 하자. $\operatorname{ev}(f) \in D$인 $f \in H$ 전체의 집합을 $H_D$라 하고, $f \in H_D$에서
$$
J(f) = \Psi(\operatorname{ev}(f)) + g(\lVert f \rVert_H)
$$
라 하자.

2. ($g$가 단조증가일 때) $g$가 단조증가이면, 모든 $f \in H_D$에서 $Pf \in H_D$이고 $J(Pf) \le J(f)$이다. 따라서 $J$가 $H_D$에서 최솟값을 가지면 $S$에 드는 최소점이 있다.
3. (표현자 정리) $g$가 순증가이면 $J$의 모든 최소점은 $S$에 든다. 곧 $f \in H_D$가 $J$의 최소점이면 실수 $c_1, \dots, c_n$이 있어
   $$
   f = \sum_{i=1}^{n} c_i k_{x_i}
   $$
   이다.
4. (계수로 쓴 목적함수) $G$가 점 $x_1, \dots, x_n$에서의 커널 행렬이고 $c \in \mathbb{R}^n$, $f = \sum_{i=1}^{n} c_i k_{x_i}$이면
   $$
   \begin{aligned}
   &\operatorname{ev}(f) = Gc, \\
   &\lVert f \rVert_H^2 = \langle Gc, c \rangle
   \end{aligned}
   $$
   이다. 따라서 $Gc \in D$이면 $J(f) = \Psi(Gc) + g\bigl(\sqrt{\langle Gc, c \rangle}\bigr)$이다.
:::

:::english
The scalars are real. Kernel matrices are as in the entry on positive semidefinite kernels, reproducing kernels and $k_x$ as in the entry on reproducing kernel Hilbert spaces. Increasing and strictly increasing functions are as in the entry on monotone functions.

Let $H$ be a reproducing kernel Hilbert space on a set $X$ with reproducing kernel $k$. Let $n$ be a natural number and $x_1, \dots, x_n \in X$. Points may be repeated. Let $S = \operatorname{span}_{\mathbb{R}} \{k_{x_1}, \dots, k_{x_n}\}$ and let $P : H \to H$ be the orthogonal projection onto $S$. Write the vector of values of $f \in H$ as
$$
\operatorname{ev}(f) = (f(x_1), \dots, f(x_n)) \in \mathbb{R}^n.
$$

1. (Projection does not change the values) For all $f \in H$, $\operatorname{ev}(Pf) = \operatorname{ev}(f)$ and $\lVert Pf \rVert_H \le \lVert f \rVert_H$. Equality holds if and only if $f \in S$.

Let $D$ be a subset of $\mathbb{R}^n$, $\Psi : D \to \mathbb{R}$ a function, and $g$ a function from the set of nonnegative real numbers to $\mathbb{R}$. Let $H_D$ be the set of all $f \in H$ with $\operatorname{ev}(f) \in D$, and for $f \in H_D$ put
$$
J(f) = \Psi(\operatorname{ev}(f)) + g(\lVert f \rVert_H).
$$

2. (When $g$ is increasing) If $g$ is increasing, then $Pf \in H_D$ and $J(Pf) \le J(f)$ for all $f \in H_D$. Hence if $J$ has a minimum on $H_D$, there is a minimum point in $S$.
3. (Representer theorem) If $g$ is strictly increasing, then every minimum point of $J$ lies in $S$. That is, if $f \in H_D$ is a minimum point of $J$, then there are real numbers $c_1, \dots, c_n$ with
   $$
   f = \sum_{i=1}^{n} c_i k_{x_i}.
   $$
4. (The objective in terms of coefficients) If $G$ is the kernel matrix at the points $x_1, \dots, x_n$, $c \in \mathbb{R}^n$ and $f = \sum_{i=1}^{n} c_i k_{x_i}$, then
   $$
   \begin{aligned}
   &\operatorname{ev}(f) = Gc, \\
   &\lVert f \rVert_H^2 = \langle Gc, c \rangle.
   \end{aligned}
   $$
   Hence if $Gc \in D$, then $J(f) = \Psi(Gc) + g\bigl(\sqrt{\langle Gc, c \rangle}\bigr)$.
:::

## 직관

자료가 $n$개 있고, 자료에 잘 맞으면서 너무 거칠지 않은 함수를 찾는다고 합시다. 후보가 무한차원 공간의 함수 전체라면 어디서부터 찾아야 할지 막막합니다. 표현자 정리는 후보를 $k_{x_1}, \dots, k_{x_n}$의 일차결합으로 줄여도 된다고 말합니다. 찾을 것은 함수가 아니라 수 $n$개입니다.

까닭은 단순합니다. 자료는 함수를 $x_1, \dots, x_n$에서만 봅니다. 함수에서 $S$와 직교하는 부분은 이 점들에서 값이 모두 $0$이므로 자료에 맞추는 데 아무 도움이 되지 않고, 노름만 키웁니다. 노름이 커지면 벌을 받는 목적함수에서는 그런 부분을 떼어 내는 것이 언제나 이득입니다.

이 정리는 최소점이 있으면 어떻게 생겼는지를 말합니다. 최소점이 있다는 말은 아닙니다.

## 증명

:::idea
$f - Pf$는 $k_{x_i}$들과 직교하므로 재생 성질에 의해 $x_i$에서의 값이 $0$이다. 노름은 피타고라스 정리로 비교한다.
:::

:::hint
$(f - Pf)(x_i)$를 $H$의 내적으로 써 보라.
:::

:::hint
$f$가 최소점인데 $S$에 들지 않으면 $J(Pf)$와 $J(f)$ 가운데 어느 쪽이 작은가?
:::

:::proof
$S$는 유한차원이므로 힐베르트 공간의 직교분해의 (2)에 의해 모든 $f \in H$는 $f = Pf + z$, $Pf \in S$, $z \in S^\perp$으로 쓰인다.

**(1).** $i \in \{1, \dots, n\}$이면 $k_{x_i} \in S$이므로 재생 성질에 의해
$$
f(x_i) - (Pf)(x_i) = \langle z, k_{x_i} \rangle_H = 0
$$
이다. 피타고라스 정리([[orthogonal-vectors|직교하는 벡터]]의 (5))에 의해 $\lVert f \rVert_H^2 = \lVert Pf \rVert_H^2 + \lVert z \rVert_H^2$이므로 $\lVert Pf \rVert_H \le \lVert f \rVert_H$이고, 등호는 정확히 $z$가 영벡터일 때, 곧 $f = Pf$일 때 성립한다. $f = Pf$인 것은 정확히 $f \in S$일 때이다.

**(2).** $\operatorname{ev}(Pf) = \operatorname{ev}(f) \in D$이므로 $Pf \in H_D$이고 $J(f)$와 $J(Pf)$의 첫 항은 같다. $g$가 단조증가이므로 $g(\lVert Pf \rVert_H) \le g(\lVert f \rVert_H)$이다. $f$가 최소점이면 $J(Pf) \le J(f)$이므로 $Pf$도 최소점이고 $S$에 든다.

**(3).** $f$가 최소점이고 $f \notin S$라 하자. (1)에 의해 $\lVert Pf \rVert_H < \lVert f \rVert_H$이고 $g$가 순증가이므로 $J(Pf) < J(f)$이다. 이것은 $f$가 최소점인 것에 어긋난다. $S$의 원소는 $k_{x_1}, \dots, k_{x_n}$의 일차결합이다.

**(4).** $k_{x_j}(x_i) = k(x_i, x_j)$이므로 $f(x_i) = \sum_{j=1}^{n} k(x_i, x_j) c_j$이고 이것은 $Gc$의 $i$번째 성분이다. 또 [[moore-aronszajn-theorem|무어–아론샤인 정리]]의 (2)와 [[quadratic-form|쌍선형 형식과 이차형식]]의 (1)에 의해
$$
\begin{aligned}
\lVert f \rVert_H^2 &= \sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j k(x_i, x_j) \\
&= \langle Gc, c \rangle
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[값을 맞추는 함수 가운데 노름이 가장 작은 것]
$X = \mathbb{N}$, $k(m, n) = \min\{m, n\}$이고 $f(1) = 1$, $f(3) = 2$인 $f \in H_k$ 가운데 노름이 가장 작은 것을 찾읍시다. $D = \{(1, 2)\}$, $\Psi = 0$, $g(s) = s$로 두면 (3)을 쓸 수 있는 꼴입니다. 최소점이 있으면 $f = c_1 k_1 + c_2 k_3$이고, (4)에 의해 $c_1 + c_2 = 1$, $c_1 + 3c_2 = 2$이므로 $c_1 = c_2 = \frac{1}{2}$입니다. 이 $f$의 값은 $f(1) = 1$, $f(2) = \frac{3}{2}$이고 $m \ge 3$이면 $f(m) = 2$입니다. 정말로 최소점인 것은 (1)에서 나옵니다. 조건을 만족하는 모든 $h$의 사영 $Ph$는 같은 조건을 만족하는 $S$의 원소이므로 이 $f$와 같고, $\lVert f \rVert \le \lVert h \rVert$입니다. 아는 두 점 사이는 곧게 잇고, 그 뒤로는 변하지 않는 수열입니다.
:::

:::example[최소점이 없는 목적함수]
$X = \{p\}$이고 $k(p, p) = 1$이라 합시다. $f$의 노름은 $|f(p)|$입니다. $n = 1$, $x_1 = p$, $D = \mathbb{R}$로 두고, $t > 0$이면 $\Psi(t) = 0$, $t \le 0$이면 $\Psi(t) = 1$이라 하고 $g(s) = s^2$이라 합시다. $f(p) = t > 0$이면 $J(f) = t^2$이므로 $J$의 값의 하한은 $0$입니다. 그러나 $t \le 0$이면 $J(f) \ge 1$이고 $t > 0$이면 $J(f) > 0$이므로 최솟값은 없습니다. $g$가 순증가이더라도 최소점이 있다는 것은 따로 보여야 합니다.
:::

:::counterexample[노름에 벌을 주지 않는 목적함수]
$X = \mathbb{R}^2$이고 $k(x, y) = \langle x, y \rangle$라 하면 $H$는 $f_v(x) = \langle v, x \rangle$ 꼴의 함수 전체이고 $\lVert f_v \rVert_H = \lVert v \rVert$입니다. $n = 1$, $x_1 = (1, 0)$, $\Psi(t) = (t - 1)^2$이고 $g$가 값이 늘 $0$인 함수라 합시다. $v = (1, 5)$이면 $J(f_v) = 0$이므로 $f_v$는 최소점이지만 $S = \{f_{(a, 0)} : a \in \mathbb{R}\}$에 들지 않습니다. $g$가 단조증가이기만 하면 (3)은 성립하지 않을 수 있습니다. (2)가 말하는 대로 $f_{(1, 0)}$도 최소점입니다.
:::

## 확인 질문

:::check[$x_1 = x_2$처럼 점이 되풀이되면 (3)의 계수 $c_1, \dots, c_n$은 하나로 정해지는가?]
아닙니다. $k_{x_1} = k_{x_2}$이므로 $c_1 + c_2$가 같으면 같은 함수입니다. 정리는 그런 계수가 있다는 것만 말합니다. 점이 서로 달라도 $G$가 가역이 아니면 같은 일이 생깁니다.
:::

:::check[목적함수가 $x_1, \dots, x_n$에서의 값이 아니라 새 점 $x_0$에서의 값에도 달려 있으면 (3)은 어떻게 바뀌는가?]
점의 열을 $x_0, x_1, \dots, x_n$으로 늘려 쓰면 됩니다. 최소점은 $k_{x_0}, k_{x_1}, \dots, k_{x_n}$의 일차결합입니다. 원래의 $S$에 든다고는 말할 수 없습니다.
:::
