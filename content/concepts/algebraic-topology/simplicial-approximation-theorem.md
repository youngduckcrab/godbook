---
title: 단체 근사 정리
title_en: Simplicial Approximation Theorem
aliases: [단체 근사의 존재, simplicial approximation theorem, finite simplicial approximation theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체의 실현 사이의 연속함수는 정의역의 복합체를 충분히 많이 무게중심 세분하면 단체 근사를 갖는다. 어떤 횟수부터는 모든 횟수에서 그렇다. 주어진 횟수에서 단체 근사가 있을 조건을 적고, 있으면 꼭짓점마다 조건에 맞는 가장 작은 꼭짓점을 값으로 하는 함수가 단체 근사라는 것을 보인다.
requires: [subset, function, image-and-preimage, family-of-sets, finite-set, maximum-of-finite-set, recursion-theorem, continuous-map, compact-space, abstract-simplicial-complex, simplicial-complex-examples, geometric-realization, barycentric-subdivision-examples, iterated-barycentric-subdivision, open-star-of-a-vertex, small-stars-after-subdivision, last-vertex-map, simplicial-approximation]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Theorem 4.1.21 과 그 앞의 문장, p. 65 (postol.txt:3300–3303)"
    checked: original
    note: "출처의 정리는 K 가 유한할 때 연속함수 h : |K| → |L| 이 sd^N(K) 에서 L 로의 단체 근사를 갖는 정수 N 이 있다는 것이고 증명은 적지 않는다. 앞의 문장이 생각을 말한다. 꼭짓점의 별마다 h⁻¹(St(w)) 꼴의 집합 하나에 들 때까지 K 를 세분한다는 것이다. 이 사이트의 단체 복합체는 늘 유한하다. (2)는 어떤 N 하나가 아니라 N₀ 이상인 모든 N 에서 단체 근사가 있다고 진술한다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, The simplicial approximation theorem 과 그 증명, p. 20 (ivanov.txt:882–909); 같은 절의 Lebesgue lemma for open coverings, p. 20 (ivanov.txt:869–880)"
    checked: original
    note: "출처는 아무 세분에서 단체의 지름이 충분히 작으면 단체 근사가 있다고 진술한다. 증명은 열린 별의 역상으로 된 열린 덮개의 르베그 수를 쓰고, 세분의 꼭짓점마다 조건에 맞는 꼭짓점 하나를 고른 다음('let us choose one of such vertices w') 단체 사상임을 확인한다. (2)의 증명은 같은 덮개를 쓴다. 르베그 수가 있다는 것은 바로 앞의 보조정리가 진술한다. 르베그 수에 관한 부분은 앞 항목으로 떼어 두었고, 고르는 대신 가장 작은 꼭짓점을 쓴다. 단체 사상이라는 확인은 단체 근사의 정의를 다룬 항목에 있다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Theorem 4.4 바로 뒤의 문장, p.6–7; Theorem 4.5 와 그 증명, p.7"
    checked: original
    note: "Theorem 4.4 뒤의 문장은 단체 근사가 있는 것이 정확히 꼭짓점 v 마다 St(v) ⊂ φ⁻¹(St(w)) 인 꼭짓점 w 가 있을 때라고 적는다. (1)이 이것을 N 번 세분한 복합체에서 쓰고 가장 작은 w 의 식을 더한 것이다. Theorem 4.5 는 덮개가 르베그 수 λ 를 갖는다는 가정에서 메시가 λ/2 보다 작은 모든 세분에 단체 근사가 있다고 한다. 출처의 진술에는 복합체가 유한하다는 가정이 없고, 르베그 수가 있다는 것이 가정에 들어 있다. 정리 앞의 문장은 공간이 콤팩트하면 모든 열린 덮개에 르베그 수가 있다고 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것이다. $\operatorname{Sd}^N K$와 $\beta_K^N$은 [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 것, 열린 별 $\operatorname{st}_K(v)$는 [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 것, $N$번 세분한 단체 근사는 [[simplicial-approximation|단체 근사]]의 것이다. $K$, $L$은 단체 복합체이고 $\varphi : X_K \to X_L$은 [[continuous-map|연속함수]]이다. 정수 $N \ge 0$과 $w \in V(\operatorname{Sd}^N K)$마다
$$
\begin{aligned}
A_N(w) = \{&v \in V(L) : \\
&\varphi\bigl(\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))\bigr) \\
&\quad \subseteq \operatorname{st}_L(v)\}
\end{aligned}
$$
로 둔다. 기호 $A_N(w)$는 이 항목에서만 쓴다.

1. (주어진 횟수에서) $N$이 $0$ 이상인 정수라 하자. $\varphi$가 $N$번 세분한 단체 근사를 갖는 것은 정확히 모든 $w \in V(\operatorname{Sd}^N K)$에서 $A_N(w) \ne \emptyset$일 때이다. 이때 $w$를 $\min A_N(w)$로 보내는 함수 $V(\operatorname{Sd}^N K) \to V(L)$은 $\varphi$의 $N$번 세분한 단체 근사이다.
2. (단체 근사 정리) 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$에서 $\varphi$는 $N$번 세분한 단체 근사를 갖는다.

$N_0$은 $\varphi$를 정한 다음에 잡는 수이다. $K = \emptyset$이면 $N_0 = 0$으로 충분하고, 단체 근사는 빈 함수이다.
:::

:::english
Let $K$, $L$ be simplicial complexes and $\varphi : X_K \to X_L$ a continuous map between their realizations. For an integer $N \ge 0$ and $w \in V(\operatorname{Sd}^N K)$ put
$$
\begin{aligned}
A_N(w) = \{&v \in V(L) : \\
&\varphi\bigl(\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))\bigr) \\
&\quad \subseteq \operatorname{st}_L(v)\}.
\end{aligned}
$$
The symbol $A_N(w)$ is used only in this entry.

1. (For a given number of subdivisions) Let $N \ge 0$ be an integer. Then $\varphi$ has a simplicial approximation after $N$ subdivisions exactly when $A_N(w) \ne \emptyset$ for every $w \in V(\operatorname{Sd}^N K)$. In that case the function $V(\operatorname{Sd}^N K) \to V(L)$ sending $w$ to $\min A_N(w)$ is a simplicial approximation of $\varphi$ after $N$ subdivisions.
2. (Simplicial approximation theorem) There is an integer $N_0 \ge 0$ such that $\varphi$ has a simplicial approximation after $N$ subdivisions for every integer $N \ge N_0$.

The number $N_0$ is taken after $\varphi$ has been fixed. If $K = \emptyset$, then $N_0 = 0$ suffices and the simplicial approximation is the empty function.
:::

## 직관

$X_L$은 꼭짓점의 열린 별들로 덮여 있습니다. $\varphi$로 되돌리면 $X_K$가 "값이 $v$의 둘레에 놓이는 점들"이라는 열린집합들로 덮입니다. $K$를 잘게 세분해서 꼭짓점의 열린 별마다 이 열린집합 가운데 하나에 통째로 들어가게 하면, 그 꼭짓점을 어디로 보낼지가 정해집니다. 들어가는 열린집합이 여럿이면 아무 것이나 써도 되고, 여기서는 가장 작은 번호를 씁니다.

그래서 연속함수에 관한 물음을 유한한 자료, 곧 세분한 꼭짓점마다 $L$의 꼭짓점 하나를 적은 표로 바꿀 수 있습니다. 얼마나 세분해야 하는지는 $\varphi$가 얼마나 심하게 움직이는지에 달려 있습니다.

## 증명

:::idea
(1)은 정의를 꼭짓점마다 읽은 것이다. (2)는 열린 별의 역상들이 $X_K$의 열린 덮개라는 것과, 충분히 세분하면 옮긴 열린 별마다 덮개의 한 원소에 든다는 보조정리를 합친 것이다.
:::

:::hint
$X_L$의 열린 덮개 $\{\operatorname{st}_L(v) : v \in V(L)\}$에서 $X_K$의 열린 덮개를 어떻게 만듭니까?
:::

:::hint
$V(L)$은 정수의 유한집합입니다. 조건에 맞는 $v$가 여럿일 때 고르지 않고 하나를 정하려면 무엇을 쓰면 됩니까?
:::

:::proof
**(1)의 증명.** $g$가 $\varphi$의 $N$번 세분한 단체 근사이면, 정의에 의해 모든 $w \in V(\operatorname{Sd}^N K)$에서 $g(w) \in A_N(w)$이므로 $A_N(w)$는 공집합이 아니다.

거꾸로 모든 $w \in V(\operatorname{Sd}^N K)$에서 $A_N(w) \ne \emptyset$이라 하자. $V(L)$은 $\mathbb{Z}$의 유한 부분집합이고 $A_N(w)$는 그 공집합이 아닌 부분집합이므로, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (3)과 (1)에 의해 유한집합이고 최솟값 $\min A_N(w) \in A_N(w)$를 갖는다. $w$마다 값이 정해졌으므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g(w) = \min A_N(w)$인 함수 $g : V(\operatorname{Sd}^N K) \to V(L)$이 있다. $g(w) \in A_N(w)$라는 것이 곧 단체 근사의 조건이다. $K = \emptyset$이면 $w$가 없으므로 조건이 저절로 성립하고 $g$는 빈 함수이다.

**(2)의 증명.** $K = \emptyset$이면 $V(\operatorname{Sd}^N K) = \emptyset$이므로 (1)에 의해 $N_0 = 0$으로 충분하다. $K \ne \emptyset$이라 하자.

*덮개.* $v \in V(L)$이면 꼭짓점의 열린 별의 (1)의 (i)에 의해 $\operatorname{st}_L(v)$는 $X_L$의 열린집합이고, $\varphi$가 연속이므로 $\varphi^{-1}(\operatorname{st}_L(v))$는 $X_K$의 열린집합이다. $x \in X_K$이면, 꼭짓점의 열린 별의 (2)에 의해 $\varphi(x) \in \operatorname{st}_L(v)$인 $v \in V(L)$이 있고 $x \in \varphi^{-1}(\operatorname{st}_L(v))$이다. 따라서
$$
\mathcal{U} = \{\varphi^{-1}(\operatorname{st}_L(v)) : v \in V(L)\}
$$
는 $X_K$의 [[compact-space|열린 덮개]]이다.

*횟수.* [[small-stars-after-subdivision|거듭 세분하면 열린 별이 덮개의 원소에 든다]]의 (2)를 $\mathcal{U}$에 쓰면 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 $N$과 모든 $w \in V(\operatorname{Sd}^N K)$에 대하여 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w)) \subseteq U$인 $U \in \mathcal{U}$가 있다.

*값.* $N \ge N_0$이고 $w \in V(\operatorname{Sd}^N K)$라 하자. 위의 $U$는 어떤 $v \in V(L)$에 대하여 $\varphi^{-1}(\operatorname{st}_L(v))$이므로 $\varphi(\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))) \subseteq \operatorname{st}_L(v)$, 곧 $v \in A_N(w)$이다. 따라서 모든 $w$에서 $A_N(w) \ne \emptyset$이고, (1)에 의해 $\varphi$는 $N$번 세분한 단체 근사를 갖는다.
:::

## 예시와 반례

:::example[변의 항등함수에 식을 써 보기]
$K = L$을 $\{0, 1\}$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]라 하고 $\varphi$를 $X_K$의 항등함수라 합시다. $N = 0$이면 $\operatorname{st}_K(0)$은 $e_{K,0}$을 품고 $e_{K,1}$을 품지 않으므로 $A_0(0) = \{0\}$이고, 마찬가지로 $A_0(1) = \{1\}$입니다. (1)의 식이 주는 것은 $V(K)$의 항등함수입니다.

$N = 1$이면 $\operatorname{Sd} K$의 꼭짓점은 $1$, $4$, $5$입니다([[barycentric-subdivision-examples|무게중심 세분의 예]]의 (1)). $A_1(1) = \{0\}$, $A_1(4) = \{1\}$이고, 가운데 꼭짓점 $5$의 열린 별은 두 끝점을 뺀 변 전체로 가므로 $A_1(5) = \{0, 1\}$입니다. (1)의 식은 $5$를 $0$으로 보냅니다. [[last-vertex-map|마지막 꼭짓점 사상]] $\ell_K$는 $5$를 $1$로 보내므로 이것과 다른 단체 근사입니다.
:::

:::counterexample[연속이 아닌 함수에서]
같은 $K = L$에서 $\psi(e_{K,0}) = e_{K,0}$이고 다른 모든 점의 값이 $e_{K,1}$인 함수 $\psi : X_K \to X_K$를 봅시다. $N$이 무엇이든 [[small-stars-after-subdivision|거듭 세분하면 열린 별이 덮개의 원소에 든다]]의 (1)에 의해 $e_{K,0} \in \beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$인 꼭짓점 $w$가 있고, 이 집합은 $X_K$에서 열려 있으므로 $e_{K,0}$이 아닌 점도 품습니다. 그래서 그 $\psi$에 의한 상은 $\{e_{K,0}, e_{K,1}\}$이고, 이 두 점을 함께 품는 꼭짓점의 열린 별은 없습니다. 얼마나 세분해도 단체 근사의 조건을 만족하는 함수가 없습니다. 증명에서 $\varphi$의 연속은 역상 $\varphi^{-1}(\operatorname{st}_L(v))$가 열려 있다는 데에 쓰였습니다.
:::

## 확인 질문

:::check[차원이 0인 복합체에서]
$K$가 공집합이 아니고 차원이 $0$이면 (2)의 $N_0$으로 늘 $0$을 쓸 수 있습니까?

---

쓸 수 있습니다. $K$의 단체는 $\{w\}$ 꼴뿐이므로 $X_K$의 점은 $e_{K,w}$뿐이고 $\operatorname{st}_K(w) = \{e_{K,w}\}$입니다. 그 상은 점 하나 $\varphi(e_{K,w})$이고, $A_0(w)$는 이 점의 운반 단체 전체라 공집합이 아닙니다. 그러므로 (1)에 의해 $0$번 세분한 단체 근사가 있고, 단체 근사의 (5)에 의해 모든 $N$에서 있습니다.
:::

:::check[한 횟수에서 있으면]
$\varphi$가 $5$번 세분한 단체 근사를 갖는다는 것만 알 때, $6$번이나 $7$번 세분한 단체 근사도 있다고 할 수 있습니까?

---

할 수 있습니다. $g$가 $5$번 세분한 단체 근사이고 $J = \operatorname{Sd}^5 K$이면, 단체 근사의 (5)에 의해 $g \circ \ell_J^1$과 $g \circ \ell_J^2$가 $6$번, $7$번 세분한 단체 근사입니다. 그래서 $\varphi$가 단체 근사를 갖는 횟수 전체는 그 가운데 가장 작은 수 이상인 모든 정수입니다.
:::
