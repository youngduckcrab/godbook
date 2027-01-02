---
title: 무어–아론샤인 정리
title_en: Moore–Aronszajn Theorem
aliases: [커널이 정하는 재생핵 힐베르트 공간, Moore-Aronszajn theorem, native space of a kernel]
kind: theorem
field: functional-analysis
msc: ["46E22"]
level: undergrad
summary: 모든 양의 준정부호 커널은 정확히 하나의 재생핵 힐베르트 공간의 재생 커널이다. 커널의 한 자리를 고정한 함수들의 일차결합에 내적을 주고 완비화한 뒤, 그 원소를 다시 집합 위의 함수로 읽어 만든다.
requires: [positive-semidefinite-kernel, reproducing-kernel-hilbert-space, real-function-space, subspace, inner-product-space, double-sum-interchange, orthogonal-decomposition-of-a-hilbert-space, completion-of-an-inner-product-space, hilbert-space, riesz-representation-in-hilbert-space, duals-of-lp-spaces, linear-map]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.4절, Theorem 22 (Moore-Aronszajn theorem)와 Proof sketch (pp.117–119)"
    checked: original
    note: "진술 (1)과, 일차결합의 공간에 이중합으로 내적을 주는 첫 부분이 출처와 같다. 출처는 마지막 완비화 단계를 그 절 끝의 참고 문헌에 맡긴다고 적는다. 여기서는 완비화의 원소를 내적으로 함수로 바꾸는 사상을 써서 그 단계를 적었다. 내적이 일차결합을 쓰는 방법에 따라 달라지지 않는다는 것도 출처는 따로 확인하지 않는다."
  - ref: mathlib4-shattering-and-rkhs
    loc: "Reproducing/Basic.lean:397–476 (OfKernel 의 구성), 478–486 (kernel_ofKernel), 537–553 (equiv, coe_equiv), 666–673 (posSemidef_norm_sq_smul_kernel_sub_outerKernel)"
    checked: original
    note: "그 파일은 유한 개의 점 밖에서 0 인 계수의 공간에 반내적을 주고 나누기와 완비화를 거친다. 여기서는 처음부터 함수의 일차결합을 쓰므로 나누는 단계가 없다. 666줄의 정리는 (3)에서 (a)이면 (c)인 쪽이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이고, 양의 준정부호 커널은 [[positive-semidefinite-kernel|양의 준정부호 커널]], 재생핵 힐베르트 공간과 재생 커널은 [[reproducing-kernel-hilbert-space|재생핵 힐베르트 공간]]의 것이다. 부분집합의 생성은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다.

$X$가 집합이고 $k : X \times X \to \mathbb{R}$가 $X$ 위의 양의 준정부호 커널이라 하자. $x \in X$마다 $z$에서의 값이 $k(z, x)$인 함수를 $k_x \in \mathbb{R}^X$라 하자.

1. (무어–아론샤인 정리) 재생 커널이 $k$인 $X$ 위의 재생핵 힐베르트 공간이 정확히 하나 있다. 이것을 $H_k$로 쓴다.
2. (일차결합의 내적) $\operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$는 $H_k$의 조밀한 부분공간이다. $n$, $m$이 자연수, $x_1, \dots, x_n, y_1, \dots, y_m \in X$이고 $a_i$, $b_j$가 실수이면
   $$
   \begin{aligned}
   &\Bigl\langle \sum_{i=1}^{n} a_i k_{x_i},\ \sum_{j=1}^{m} b_j k_{y_j} \Bigr\rangle_{H_k} \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j k(x_i, y_j)
   \end{aligned}
   $$
   이다.
3. ($H_k$에 드는 함수) $f : X \to \mathbb{R}$가 함수이고 $c \ge 0$이 실수라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $f \in H_k$이고 $\lVert f \rVert_{H_k} \le c$이다.
   - (b) 모든 자연수 $n$과 $x_1, \dots, x_n \in X$, 실수 $a_1, \dots, a_n$에서
     $$
     \begin{aligned}
     &\Bigl(\sum_{i=1}^{n} a_i f(x_i)\Bigr)^2 \\
     &\ \le c^2 \sum_{i=1}^{n} \sum_{j=1}^{n} a_i a_j k(x_i, x_j)
     \end{aligned}
     $$
     이다.
   - (c) $(x, y)$에서의 값이 $c^2 k(x, y) - f(x) f(y)$인 함수는 $X$ 위의 양의 준정부호 커널이다.
:::

:::english
The scalars are real. Positive semidefinite kernels, reproducing kernel Hilbert spaces and reproducing kernels are as in the entries on them. The span of a subset is as in the entry on the orthogonal decomposition of a Hilbert space.

Let $X$ be a set and $k : X \times X \to \mathbb{R}$ a positive semidefinite kernel on $X$. For $x \in X$ let $k_x \in \mathbb{R}^X$ be the function whose value at $z$ is $k(z, x)$.

1. (Moore–Aronszajn theorem) There is exactly one reproducing kernel Hilbert space on $X$ whose reproducing kernel is $k$. It is written $H_k$.
2. (Inner products of linear combinations) $\operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$ is a dense subspace of $H_k$. If $n$, $m$ are natural numbers, $x_1, \dots, x_n, y_1, \dots, y_m \in X$ and $a_i$, $b_j$ are real numbers, then
   $$
   \begin{aligned}
   &\Bigl\langle \sum_{i=1}^{n} a_i k_{x_i},\ \sum_{j=1}^{m} b_j k_{y_j} \Bigr\rangle_{H_k} \\
   &\quad = \sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j k(x_i, y_j).
   \end{aligned}
   $$
3. (Functions in $H_k$) Let $f : X \to \mathbb{R}$ be a function and $c \ge 0$ a real number. The following three are equivalent.
   - (a) $f \in H_k$ and $\lVert f \rVert_{H_k} \le c$.
   - (b) For every natural number $n$, all $x_1, \dots, x_n \in X$ and all real numbers $a_1, \dots, a_n$,
     $$
     \begin{aligned}
     &\Bigl(\sum_{i=1}^{n} a_i f(x_i)\Bigr)^2 \\
     &\ \le c^2 \sum_{i=1}^{n} \sum_{j=1}^{n} a_i a_j k(x_i, x_j).
     \end{aligned}
     $$
   - (c) The function whose value at $(x, y)$ is $c^2 k(x, y) - f(x) f(y)$ is a positive semidefinite kernel on $X$.
:::

## 직관

재생핵 힐베르트 공간은 커널을 하나 줍니다. 이 정리는 거꾸로 커널만 적어 내면 공간이 저절로 따라온다고 말합니다. 가우스 커널처럼 식 하나를 적으면, 그 뒤에 함수의 힐베르트 공간 하나가 정해져 있습니다.

공간을 짓는 재료는 $k_x$들입니다. 완성된 공간에서는 $\langle k_x, k_y \rangle = k(x, y)$여야 하므로, 일차결합끼리의 내적은 이중합으로 정할 수밖에 없습니다. 이렇게 지은 공간에는 구멍이 있을 수 있어 완비화를 합니다. 그런데 완비화의 원소는 추상적인 벡터이지 $X$ 위의 함수가 아닙니다. 그래서 벡터 $h$를 $x$마다 $k_x$와의 내적을 값으로 갖는 함수로 읽습니다. 재생 성질이 마지막에 얻는 결론이면서 동시에 함수로 읽는 방법이 되는 것입니다.

(3)은 $H_k$에 드는 함수를 힐베르트 공간을 거치지 않고 알아보는 방법입니다. 유한 개의 점에서의 부등식만 확인하면 됩니다.

## 증명

:::idea
일차결합의 공간 $H_0$에 이중합으로 내적을 준다. 값이 결합을 쓰는 방법에 따라 달라지지 않는 것은, 이중합을 한쪽 함수의 값만으로 쓸 수 있기 때문이다. $H_0$를 완비화하고 완비화의 벡터를 $k_x$의 상과의 내적으로 $X$ 위의 함수로 옮긴다.
:::

:::hint
$f = \sum_i a_i k_{x_i}$이면 $\sum_i \sum_j a_i b_j k(x_i, y_j) = \sum_j b_j f(y_j)$이다.
:::

:::hint
$\langle f, f \rangle = 0$일 때 $\langle f + t k_x, f + t k_x \rangle \ge 0$을 모든 실수 $t$에서 써 보라.
:::

:::hint
(3)의 (b)는 $\sum_i a_i k_{x_i}$를 $\sum_i a_i f(x_i)$로 보내는 사상이 유계 범함수라는 말이다.
:::

:::proof
**(1)과 (2)의 준비: $H_0$의 내적.** $H_0 = \operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$는 $\mathbb{R}^X$의 부분공간이다. $X = \emptyset$이면 $\mathbb{R}^X$는 영공간이고 (1), (2)는 분명하며, (3)도 $f$가 빈 함수뿐이라 셋 모두 참이다. $X \ne \emptyset$이라 하자. $H_0$의 원소 $f = \sum_{i=1}^{n} a_i k_{x_i}$와 $g = \sum_{j=1}^{m} b_j k_{y_j}$에 대하여 $k$의 대칭과 [[double-sum-interchange|이중 합의 순서 바꾸기]]에 의해
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{m} a_i b_j k(x_i, y_j) \\
&\quad = \sum_{j=1}^{m} b_j f(y_j) = \sum_{i=1}^{n} a_i g(x_i)
\end{aligned}
$$
이다. 가운데 식은 $f$를 쓰는 방법에 따라 달라지지 않고, 오른쪽 식은 $g$를 쓰는 방법에 따라 달라지지 않는다. 따라서 이 수는 함수 $f$, $g$만으로 정해진다. 이것을 $\langle f, g \rangle_0$으로 쓴다.

가운데 식은 $f$에 대하여 선형이고, $k$가 대칭이므로 $\langle f, g \rangle_0 = \langle g, f \rangle_0$이다. $k$가 양의 준정부호 커널이므로 $0 \le \langle f, f \rangle_0$이다. 또 $g = k_x$로 두면
$$
\langle f, k_x \rangle_0 = f(x)
$$
이다. 이것을 (가)라 부르자. $\langle f, f \rangle_0 = 0$이라 하고 $x \in X$, $\kappa = k(x, x)$라 하자. $\kappa \ge 0$이고, 모든 실수 $t$에서
$$
\begin{aligned}
0 &\le \langle f + t k_x, f + t k_x \rangle_0 \\
&= 2t f(x) + t^2 \kappa
\end{aligned}
$$
이다. $t = -f(x)/(1 + \kappa)$를 넣으면 오른쪽은
$$
-\frac{(2 + \kappa) f(x)^2}{(1 + \kappa)^2}
$$
이므로 $f(x) = 0$이다. $x$는 아무 점이었으므로 $f$는 영벡터이다. 그러므로 $\langle \cdot, \cdot \rangle_0$은 $H_0$ 위의 내적이다.

**(1) 존재.** [[completion-of-an-inner-product-space|내적공간의 완비화]]의 (1)에 의해 내적공간 $H_0$의 완비화 $(\widehat{H}, J)$가 있다. $h \in \widehat{H}$에 대하여 $x$에서의 값이
$$
(\Phi h)(x) = \langle h, J k_x \rangle
$$
인 함수를 $\Phi h \in \mathbb{R}^X$라 하자. $\Phi : \widehat{H} \to \mathbb{R}^X$는 선형이다. $\Phi h$가 영벡터이면 $h$는 모든 $J k_x$와 직교한다. $J$가 선형이므로 $\{J k_x : x \in X\}$의 생성은 $J(H_0)$이고, 이것은 $\widehat{H}$에서 조밀하다. 힐베르트 공간의 직교분해의 (5)에 의해 $h$는 영벡터이다. 따라서 $\Phi$는 단사이다. $f \in H_0$이면 (가)에 의해
$$
\begin{aligned}
(\Phi J f)(x) &= \langle Jf, J k_x \rangle \\
&= \langle f, k_x \rangle_0 = f(x)
\end{aligned}
$$
이므로 $\Phi J f = f$이다. 이것을 (나)라 부르자.

$H = \Phi(\widehat{H})$는 $\mathbb{R}^X$의 부분공간이고, $\Phi$가 단사이므로 $\langle \Phi h, \Phi h' \rangle_H = \langle h, h' \rangle$으로 $H$ 위의 내적을 정할 수 있다. $\Phi : \widehat{H} \to H$는 노름을 지키는 전단사 선형사상이므로 [[hilbert-space|힐베르트 공간]]의 (8)에 의해 $H$는 힐베르트 공간이다. (나)에 의해 $k_x = \Phi J k_x \in H$이고, $f = \Phi h \in H$이면
$$
\begin{aligned}
\langle f, k_x \rangle_H &= \langle h, J k_x \rangle \\
&= (\Phi h)(x) = f(x)
\end{aligned}
$$
이다. 재생핵 힐베르트 공간의 (4)에 의해 $H$는 재생핵 힐베르트 공간이고 재생 커널은 $k$이다.

**(1) 유일성.** 재생핵 힐베르트 공간의 (5)이다.

**(2).** 재생핵 힐베르트 공간의 (1)에 의해 $H_k$에서 $\langle k_{x}, k_{y} \rangle = k(x, y)$이고, 내적의 두 자리의 선형성에서 등식이 나온다. 조밀한 것은 재생핵 힐베르트 공간의 (2)이다.

**(3).** (b)의 오른쪽에서 왼쪽을 뺀 것은
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{n} a_i a_j \bigl(c^2 k(x_i, x_j) \\
&\qquad\qquad - f(x_i) f(x_j)\bigr)
\end{aligned}
$$
이다. 괄호 안의 함수는 대칭이므로 (b)와 (c)는 같은 말이다. 또 (2)에 의해 (b)의 오른쪽은 $g = \sum_{i=1}^{n} a_i k_{x_i}$로 두었을 때 $c^2 \lVert g \rVert_{H_k}^2$이다.

(a)를 가정하면 재생 성질에 의해 $\sum_{i=1}^{n} a_i f(x_i) = \langle f, g \rangle_{H_k}$이고, 그 제곱은 코시–슈바르츠 부등식에 의해 $c^2 \lVert g \rVert_{H_k}^2$ 이하이다. 곧 (b)이다.

(b)를 가정하자. $L = \operatorname{span}_{\mathbb{R}} \{k_x : x \in X\}$의 원소 $g = \sum_{i=1}^{n} a_i k_{x_i}$에 $\ell(g) = \sum_{i=1}^{n} a_i f(x_i)$를 대응시킨다. $g$를 쓰는 두 방법이 있으면 그 차는 영벡터를 쓰는 한 방법이고, (b)에 의해 그에 대응하는 수의 제곱은 $0$ 이하이므로 그 수는 $0$이다. 따라서 $\ell(g)$는 $g$만으로 정해지고, $\ell : L \to \mathbb{R}$는 선형이며 $|\ell(g)| \le c \lVert g \rVert_{H_k}$이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (4)와 (2)에 의해 $L$의 모든 원소 $g$에서 $\ell(g) = \langle g, u \rangle_{H_k}$이고 $\lVert u \rVert_{H_k} \le c$인 $u \in H_k$가 있다. $g = k_x$를 넣으면 $f(x) = \ell(k_x) = \langle k_x, u \rangle_{H_k} = u(x)$이다. 그러므로 $f = u \in H_k$이고 (a)이다.
:::

## 예시와 반례

:::example[실수의 곱이 정하는 공간]
$X = \mathbb{R}$이고 $k(x, y) = xy$라 합시다. $k_x$는 $z$에서의 값이 $xz$인 함수이므로 일차결합은 모두 $f(z) = az$ 꼴입니다. 이 공간은 $1$차원이라 이미 힐베르트 공간이고, (2)에 의해 $k_1$의 노름은 $\sqrt{k(1, 1)} = 1$입니다. $H_k$는 $f(z) = az$ 꼴의 함수 전체이고 $\lVert f \rVert_{H_k} = |a|$입니다. $k(x, y) = 1 + xy$이면 $H_k$는 $f(z) = a + bz$ 꼴의 함수 전체이고 노름은 $\sqrt{a^2 + b^2}$입니다. 재생핵 힐베르트 공간의 (6)에서 $1$과 $z$를 정규직교 기저로 둔 것입니다.
:::

:::example[상수함수가 드는지 보기]
$X$가 집합이고 $k(x, y)$가 $x = y$이면 $1$, 아니면 $0$이라 합시다. 상수함수 $1$은 $H_k$에 들까요? (3)의 (b)에서 서로 다른 점 $n$개와 $a_i = 1$을 쓰면 $n^2 \le c^2 n$, 곧 $n \le c^2$입니다. $X$가 무한집합이면 이런 $c$는 없으므로 들지 않습니다. $X$의 원소가 $N$개이면 코시–슈바르츠 부등식에 의해 $c = \sqrt{N}$으로 (b)가 성립하므로 들고, 노름은 $\sqrt{N}$입니다.
:::

:::counterexample[같은 함수의 모임과 다른 커널]
$X = \{p\}$가 점 하나이고 $\mathbb{R}^X$에 내적 $\langle f, g \rangle = f(p) g(p)$를 주면 재생 커널은 $k(p, p) = 1$입니다. 내적을 $\frac{1}{4} f(p) g(p)$로 바꾸면 $f(p) = \langle f, h \rangle$인 $h$는 $h(p) = 4$이므로 커널은 $k(p, p) = 4$입니다. 함수의 모임은 같지만 내적이 다르므로 재생 커널도 다릅니다. 커널은 함수의 모임만이 아니라 노름까지 정하고, 모임만으로는 커널을 알 수 없습니다.
:::

## 확인 질문

:::check[$k$가 $X$ 위의 양의 준정부호 커널이고 $a$가 양수일 때 $H_{ak}$와 $H_k$는 어떤 관계인가?]
함수의 모임은 같고 $\lVert f \rVert_{H_{ak}} = \lVert f \rVert_{H_k} / \sqrt{a}$입니다. (3)의 (b)에서 커널을 $ak$로 바꾸는 것은 $c$를 $\sqrt{a}\,c$로 바꾸는 것과 같기 때문입니다. $k$가 커질수록 같은 함수의 노름은 작아집니다.
:::

:::check[$f$가 $H_k$의 원소이면 어떤 점 $x$에서 $k(x, x) = 0$일 때 $f(x)$는 얼마인가? (3)으로 답하라.]
$0$입니다. (3)의 (b)에서 $n = 1$, $x_1 = x$, $a_1 = 1$로 두면 $f(x)^2 \le c^2 k(x, x) = 0$입니다.
:::
