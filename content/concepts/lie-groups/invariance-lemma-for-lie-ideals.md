---
title: 아이디얼의 공통 고유벡터에 관한 불변성 보조정리
title_en: Invariance Lemma for Ideals
aliases: [불변성 보조정리, 리 정리의 핵심 보조정리, 공통 고유공간의 불변성, invariance lemma, common eigenvectors of an ideal]
kind: lemma
field: lie-groups
msc: ["17B10", "17B30"]
level: undergrad
summary: 복소수 위의 리 대수의 유한차원 표현에서 아이디얼의 모든 원소가 함께 갖는 고유벡터들의 공간은 리 대수 전체에 대하여 불변이고, 그 고윳값은 전체와의 괄호에서 0 이다. 리 정리의 핵심 단계이다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, matrix-over-a-ring, eigenvalue-over-a-field, invariant-subspace-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, power-in-a-group, complex-field, integers-modulo-n, recursion-theorem, well-ordering-principle, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, representation-of-a-lie-algebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.4 Lie's theorem, Lemma 15.18 과 그 증명, p.78–79, Remark 15.20, p.80; 16절의 16.1, Proposition 16.9 의 증명, p.83; 11절의 11.1, Example 11.7, p.61"
    checked: original
    note: "출처 Lemma 15.18 이 (2)와 (3)이고, 증명도 같은 계산(한 벡터에 x 를 되풀이해 얻은 공간에서의 대각합)이다. (4)는 (3)을 기약 표현에 쓴 것이고, Proposition 16.9 의 증명이 아이디얼이 근기인 경우에 같은 논법을 쓴다. Remark 15.20 은 표수가 p 이면 성립하지 않는 예를 든다. 반례 '표수 3에서 깨지는 예' 의 두 행렬은 그 예의 p = 3 인 경우와 같은 모양이다. 예 '중심인 경우' 는 중심의 원소의 일반화된 고유공간이 부분표현이라는 Example 11.7 과 같은 발상이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.5 Lie's Theorem, Lemma 1.5.1 의 증명, p.29–30; 1.4 Representations of Lie algebras, Exercise 1.4.12, p.25"
    checked: original
    note: "출처 Lemma 1.5.1 의 증명의 끝은 아이디얼 H 의 모든 원소가 0 으로 보내는 벡터의 공간이 부분표현임을 보이고, 기약이면 그것이 전체라고 한다. (3)과 (4)에서 λ = 0 인 경우이고 계산도 같다. Exercise 1.4.12 는 표수 2 에서 2차원 가해 리 대수의 2차원 기약 표현을 든다. 반례 '표수 3에서 깨지는 예' 와 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[lie-algebra|리 대수]]이고 $(V, \sigma)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자($V$는 $\mathbb{C}$ 위의 유한차원 벡터공간이다). 아이디얼은 리 대수의 것이고, $\sigma$-불변 부분공간과 기약 표현은 표현 항목의 것이다. $L$의 차원에는 가정을 두지 않는다. $I$가 $L$의 아이디얼이고 $\lambda : I \to \mathbb{C}$가 함수라 하자. 모든 $a \in I$에서 $\sigma(a)v = \lambda(a)v$인 $v \in V$ 전체의 집합을 $V_\lambda$로 쓴다. $V_\lambda$의 $0_V$ 아닌 원소는 $I$의 모든 원소가 정하는 사상의 공통 [[eigenvalue-over-a-field|고유벡터]]이다. $V_\lambda$는 $V$의 부분공간이다. **$V_\lambda \ne \{0_V\}$라 하자.** 다음이 성립한다.

1. (선형) $\lambda$는 선형사상이다.
2. (괄호에서 $0$) 모든 $x \in L$과 $a \in I$에서 $\lambda([x, a]) = 0$이다.
3. (불변) $V_\lambda$는 $\sigma$-불변이다. 곧 모든 $x \in L$과 $v \in V_\lambda$에서 $\sigma(x)v \in V_\lambda$이다.
4. (기약인 경우) $(V, \sigma)$가 기약 표현이면 $V_\lambda = V$이고, 모든 $a \in I$에서 $\sigma(a) = \lambda(a)\, i_V$이다.
:::

:::english
Let $L$ be a Lie algebra over $\mathbb{C}$ and $(V, \sigma)$ a representation of $L$ ($V$ is a finite-dimensional vector space over $\mathbb{C}$). Ideals are those of the entry on Lie algebras, and $\sigma$-invariant subspaces and irreducible representations are those of the entry on representations. No assumption is made on the dimension of $L$. Let $I$ be an ideal of $L$ and $\lambda : I \to \mathbb{C}$ a function. We write $V_\lambda$ for the set of all $v \in V$ with $\sigma(a)v = \lambda(a)v$ for every $a \in I$.
The elements of $V_\lambda$ other than $0_V$ are common eigenvectors of the maps given by all elements of $I$. $V_\lambda$ is a subspace of $V$. **Suppose $V_\lambda \ne \{0_V\}$.** The following hold.

1. (Linear) $\lambda$ is a linear map.
2. (Zero on brackets) $\lambda([x, a]) = 0$ for every $x \in L$ and $a \in I$.
3. (Invariant) $V_\lambda$ is $\sigma$-invariant. That is, $\sigma(x)v \in V_\lambda$ for every $x \in L$ and $v \in V_\lambda$.
4. (The irreducible case) If $(V, \sigma)$ is an irreducible representation, then $V_\lambda = V$, and $\sigma(a) = \lambda(a)\, i_V$ for every $a \in I$.
:::

## 직관

아이디얼 $I$의 원소 $a$들이 모두 $v$를 늘이거나 줄이기만 한다고 합시다. $I$에 속하지 않는 $x$로 $v$를 옮기면 어떻게 될까요? $a$와 $x$의 순서를 바꾸면

$$
\sigma(a)\sigma(x)v = \sigma(x)\sigma(a)v + \sigma([a, x])v
$$

입니다. $I$가 아이디얼이므로 $[a, x]$도 $I$에 속하고, 오른쪽은 $\lambda(a)\sigma(x)v + \lambda([a, x])v$가 됩니다. $\lambda([a, x])$가 $0$이기만 하면 $\sigma(x)v$도 같은 고윳값을 갖는 공통 고유벡터입니다. 그래서 (3)은 (2)에 달려 있습니다.

(2)는 이 식만 보아서는 나오지 않습니다. 여기서 대각합을 씁니다. $v$에 $x$를 되풀이해 적용한 벡터들로 공간 $U$를 만들면, 그 위에서 $a$의 행렬은 위삼각이고 대각성분이 모두 $\lambda(a)$입니다. 그래서 $[x, a]$의 대각합은 $\lambda([x, a])$의 $\dim U$배입니다. 한편 두 사상의 괄호의 대각합은 언제나 $0$입니다. $\dim U$는 $0$이 아닌 자연수이고, 복소수에서는 $0$이 아닌 자연수로 나눌 수 있으므로 $\lambda([x, a]) = 0$입니다.

마지막 문장이 기저체를 가리는 곳입니다. $3 = 0$인 체에서 $\dim U = 3$이면 아무 결론도 나오지 않습니다. 아래의 반례가 바로 그 경우입니다.

## 증명

:::idea
$0_V$ 아닌 $v \in V_\lambda$와 $x \in L$을 고정하고 $v_0 = v$, $v_{k+1} = \sigma(x)v_k$로 둔다. 처음으로 일차종속이 되기 전까지의 $v_0, \dots, v_{m-1}$이 생성하는 공간 $U$는 $\sigma(x)$와 모든 $\sigma(a)$($a \in I$)에 대하여 불변이다. $U$ 위에서 $\sigma([x, a])$의 대각합을 두 가지로 계산한다.
:::

:::hint
$U_k = \operatorname{span}_{\mathbb{C}}(v_0, \dots, v_{k-1})$일 때, 모든 $a \in I$에서 $\sigma(a)v_k - \lambda(a)v_k \in U_k$임을 $k$에 관한 귀납법으로 보인다. $[a, x] \in I$에도 귀납 가정을 쓴다.
:::

:::hint
$\sigma([x, a])$를 $U$로 제한한 것은 $U$ 위의 두 사상의 괄호이므로 대각합이 $0$이다.
:::

:::proof
**쓰는 사실.** "표현의 (n)"은 [[representation-of-a-lie-algebra|리 대수의 표현]], "대각합의 (n)"은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], "생성의 (n)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (n)이다. $V_\lambda$는 $\sigma(a) - \lambda(a)i_V$의 핵들의 교집합이므로 부분공간이다. 가정에 의해 $v \ne 0_V$인 $v \in V_\lambda$를 하나 고정한다.

**1의 증명.** $a, b \in I$이고 $\alpha \in \mathbb{C}$이면 $\sigma$가 선형이므로
$$
\begin{aligned}
\lambda(\alpha a + b)v &= \sigma(\alpha a + b)v \\
&= (\alpha\lambda(a) + \lambda(b))v
\end{aligned}
$$
이다. $v \ne 0_V$이므로 $\lambda(\alpha a + b) = \alpha\lambda(a) + \lambda(b)$이다.

**2의 증명.** $x \in L$을 고정하고 $v_0 = v$, $v_{k+1} = \sigma(x)v_k$($k \ge 0$)로 둔다. $k \ge 0$에 대하여 $U_k = \operatorname{span}_{\mathbb{C}}(v_0, \dots, v_{k-1})$이라 하면 $U_0 = \{0_V\}$이고 $U_k \subseteq U_{k+1}$이며, $U_k$를 생성하는 벡터의 $\sigma(x)$에 의한 값이 $U_{k+1}$에 속하므로 $u \in U_k$이면 $\sigma(x)u \in U_{k+1}$이다.

*첫째 단계.* 모든 $k \ge 0$과 모든 $a \in I$에서
$$
\sigma(a)v_k - \lambda(a)v_k \in U_k
$$
임을 $k$에 관한 귀납법으로 보인다. $k = 0$이면 왼쪽은 $0_V$이다. $k$에서 모든 $a \in I$에 대하여 성립한다고 하자. $a \in I$이면 $\sigma(a)v_k = \lambda(a)v_k + u$인 $u \in U_k$가 있다. $\sigma(a) \circ \sigma(x) = \sigma(x) \circ \sigma(a) + \sigma([a, x])$이므로
$$
\begin{aligned}
\sigma(a)v_{k+1} &= \sigma(x)\sigma(a)v_k \\
&\quad + \sigma([a, x])v_k \\
&= \lambda(a)v_{k+1} + \sigma(x)u \\
&\quad + \sigma([a, x])v_k
\end{aligned}
$$
이다. $\sigma(x)u \in U_{k+1}$이고, $[a, x] \in I$이므로 귀납 가정에 의해 $\sigma([a, x])v_k \in \operatorname{span}_{\mathbb{C}}(v_k) + U_k = U_{k+1}$이다.

*둘째 단계.* $v_0, \dots, v_{l-1}$이 일차독립인 자연수 $l$ 가운데 가장 큰 것을 $m$이라 하자. $v_0 \ne 0_V$이므로 $l = 1$이 그런 수이고, 그런 수는 $\dim_{\mathbb{C}} V$ 이하이므로([[dimension-over-a-field|체 위의 차원]]의 (5)) 가장 큰 것이 있다([[well-ordering-principle|정렬 원리]]의 (4)). $U = U_m$이라 하자. $v_0, \dots, v_m$은 일차종속이므로 생성의 (4)의 (i)에 의해 $v_m \in U$이고, 따라서 $U$는 $\sigma(x)$-불변이다. $a \in I$이고 $k \le m - 1$이면 첫째 단계에 의해 $\sigma(a)v_k \in U_{k+1} \subseteq U$이므로 $U$는 $\sigma(a)$-불변이다. 또 $U$의 기저 $v_0, \dots, v_{m-1}$에 관한 $\sigma(a)|_U$의 행렬은 위삼각이고 대각성분이 모두 $\lambda(a)$이다. 따라서
$$
\operatorname{tr}(\sigma(a)|_U) = m \cdot \lambda(a) \qquad (a \in I)
$$
이다.

*셋째 단계.* $a \in I$라 하자. $[x, a] \in I$이므로 위의 식에 의해 $\operatorname{tr}(\sigma([x, a])|_U) = m \cdot \lambda([x, a])$이다. 한편 $U$는 $\sigma(x)$와 $\sigma(a)$에 대하여 불변이므로
$$
\begin{aligned}
\sigma([x, a])|_U &= \sigma(x)|_U \circ \sigma(a)|_U \\
&\quad - \sigma(a)|_U \circ \sigma(x)|_U
\end{aligned}
$$
이고, 대각합의 (3)에 의해 이것의 대각합은 $0$이다. 따라서 $m \cdot \lambda([x, a]) = 0$이다. 왼쪽은 $m$을 복소수로 본 것과 $\lambda([x, a])$의 곱이고, $m \ge 1$을 복소수로 본 것은 $0$이 아니므로([[complex-field|복소수체]]의 (2)의 (i)) $\lambda([x, a]) = 0$이다.

**3의 증명.** $x \in L$, $w \in V_\lambda$, $a \in I$라 하자. (2)와 (1)에 의해 $\lambda([a, x]) = -\lambda([x, a]) = 0$이므로
$$
\begin{aligned}
\sigma(a)\sigma(x)w &= \sigma(x)\sigma(a)w \\
&\quad + \sigma([a, x])w \\
&= \lambda(a)\sigma(x)w
\end{aligned}
$$
이다. 곧 $\sigma(x)w \in V_\lambda$이다.

**4의 증명.** (3)에 의해 $V_\lambda$는 $\{0_V\}$가 아닌 $\sigma$-불변 부분공간이므로 $V_\lambda = V$이다. 그러면 모든 $v \in V$와 $a \in I$에서 $\sigma(a)v = \lambda(a)v$이다.
:::

## 예시와 반례

:::example[위삼각행렬에서 본 불변성]
$L$이 $2 \times 2$ 위삼각행렬 전체이고 $(\mathbb{C}^2, \sigma)$가 표준 표현, 곧 $\sigma(A) = T_A$라 합시다. $E_{i,j}$는 $(i, j)$ 성분만 $1$인 [[matrix-over-a-ring|행렬]]입니다. $I = \operatorname{span}_{\mathbb{C}}(E_{1,2})$는 아이디얼이고, $E_{1,2}$는 멱영이므로 그 고윳값은 $0$뿐입니다. $\lambda = 0$으로 두면 $V_\lambda = \operatorname{span}_{\mathbb{C}}(e_1)$입니다. 위삼각행렬은 $e_1$을 $e_1$의 스칼라배로 보내므로 $V_\lambda$는 정말로 모든 $\sigma(A)$에 대하여 불변입니다. $\lambda([E_{1,1}, E_{1,2}]) = \lambda(E_{1,2}) = 0$으로 (2)도 맞습니다.
:::

:::example[중심인 경우]
$I = \operatorname{span}_{\mathbb{C}}(z)$이고 $z$가 $L$의 중심에 속하면, $V_\lambda$는 $\sigma(z)$의 고윳값 $\lambda(z)$에 대한 고유공간입니다. 모든 $\sigma(x)$가 $\sigma(z)$와 교환하므로 이 고유공간이 $\sigma$-불변이라는 것은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]에서 본, 교환하는 사상의 핵이 불변이라는 사실입니다. 보조정리는 이것을 중심이 아닌 아이디얼로 넓힌 것입니다.
:::

:::counterexample[아이디얼이 아닌 부분 리 대수에서 깨지는 예]
$\mathfrak{sl}_2(\mathbb{C})$의 표준 표현과 기저 $H, X, Y$([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6))를 봅시다. $\operatorname{span}_{\mathbb{C}}(H)$는 부분 리 대수이지만 아이디얼이 아닙니다. $\lambda(cH) = c$로 두면 모든 $c$에서 $T_{cH}v = \lambda(cH)v$인 $v$ 전체는 $\operatorname{span}_{\mathbb{C}}(e_1)$인데, $T_Y e_1 = e_2$이므로 불변이 아닙니다. 증명에서 $[a, x] \in I$를 쓴 곳이 무너집니다.
:::

:::counterexample[표수 3에서 깨지는 예]
$\mathbb{C}$를 $\mathbb{Z}_3$([[integers-modulo-n|법 3의 정수]]의 체)로 바꾸고
$$
\begin{aligned}
A &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
\end{aligned}
$$
라 합시다. $AB - BA$의 $(j, k)$ 성분은 $A$의 두 대각성분의 차와 $B$의 $(j, k)$ 성분의 곱이고, 그 차는 $B$의 $1$이 놓인 세 자리에서 $1 - 0$, $2 - 1$, $0 - 2$로 모두 $1$입니다. 그래서 $[A, B] = B$이고, $\operatorname{span}(B)$는 리 대수 $\operatorname{span}(A, B)$의 아이디얼입니다. $v = (1, 1, 1)$은 $Bv = v$를 만족하므로 $\lambda(B) = 1$인 공통 고유벡터인데 $\lambda([A, B]) = \lambda(B) = 1 \ne 0$입니다. $Av = (0, 1, 2)$도 $B$의 고유벡터가 아닙니다. 증명의 $U$는 $3$차원이고, $3 \cdot \lambda([A, B]) = 0$에서 아무것도 얻지 못합니다.
:::

## 확인 질문

:::check[$V_\lambda = \{0_V\}$이면 (2)와 (3)은 어떻게 되는가?]
(3)은 $\{0_V\}$가 불변이므로 당연히 참입니다. (1)과 (2)는 성립한다고 할 수 없습니다. $V_\lambda = \{0_V\}$이면 $\lambda$는 표현과 아무 관계가 없는 아무 함수일 수 있기 때문입니다.
:::

:::check[$I = L$이고 $V_\lambda \ne \{0_V\}$이면 $\lambda$에 대하여 무엇을 알 수 있는가?]
(2)에 의해 모든 $x, y \in L$에서 $\lambda([x, y]) = 0$이고, $\lambda$는 선형이므로 $[L, L]$에서 $0$입니다. 예컨대 $[L, L] = L$이면 $\lambda = 0$이고, 공통 고유벡터는 모든 $\sigma(x)$가 $0$으로 보내는 벡터입니다.
:::
