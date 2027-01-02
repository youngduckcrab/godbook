---
title: 리 군과 그 리 대수
title_en: "Lie Groups and Their Lie Algebras"
aliases: ["리 군", "왼쪽 불변 벡터장", "리 군 준동형", "리 군의 리 대수", "Lie group", "left-invariant vector field", "Lie group homomorphism", "Lie algebra of a Lie group"]
kind: definition
field: lie-groups
msc: ["22E15", "22E60"]
level: grad
summary: "곱과 역원이 매끄러운 다양체인 군을 리 군으로 정의한다. 왼쪽 불변 벡터장으로 항등원의 접공간에 리 대수의 구조를 주고, 준동형의 계수가 일정하다는 것, 단위원의 연결 성분, 부분다양체인 부분군이 닫혀 있다는 것을 증명한다."
requires: [vector-field-as-derivation, flow-on-an-abstract-manifold, tangent-bundle-of-an-abstract-manifold, submanifold-of-an-abstract-manifold, constant-rank-theorem, whitney-embedding-theorem, differential-and-curves, tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, lie-algebra, group, group-homomorphism, group-isomorphism, subgroup, normal-subgroup, homomorphism-kernel-and-image, left-coset, subgroup-generated-by-a-subset, connected-component, continuous-image-of-connected, connected-space, invertible-matrix-over-a-domain, matrix-space-metric, determinant-over-a-commutative-ring, lie-algebras-of-classical-groups]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Lie groups · Lie algebras, 3b-liegroups.tex:7–378"
    checked: original
    note: "정의와 평행이동(9–80행), 준동형의 계수가 일정하다는 것(82–105행), 왼쪽 불변 벡터장의 공간과 항등원의 접공간의 동형(246–288행), 준동형의 미분이 괄호를 지킨다는 것(340–360행)의 증명을 따른다. 전단사인 준동형이 동형이라는 것은 다른 책의 정리를 인용해 얻고(107–109행), 왼쪽 불변 벡터장의 완비성은 연습문제이며(326–333행), GL(n) 의 괄호가 행렬의 교환자라는 것은 증명 없이 적는다(371–378행). 여기서는 셋 모두 증명한다. 평행화 가능하다는 것은 305–310행, 곱은 32–36행, 괄호가 왼쪽 불변이라는 것은 231–237행(증명은 연습문제)이다. 예시 '행렬식과 특수선형군'은 54행의 준동형과 140–157행의 연습문제(2차의 경우)에 있다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Definition 1.1–Proposition 1.22, p. 3–10, Lemma 1.51, p. 21–22"
    checked: original
    note: "부분다양체인 부분군이 닫혀 있다는 것은 Proposition 1.18 (p. 8–9), 연결 성분과 생성은 Proposition 1.22 (p. 10)이다. 출처의 1.18 은 점열을 쓰고, 이 항목은 열린집합만 쓴다. 확인 질문의 '역원이 저절로 매끄럽다'는 Exercise 1.16 (p. 7)과 같은 내용이다."
  - ref: chua-differential-geometry
    loc: "Lie groups, dg.tex:1342–1499"
    checked: original
    note: "GL_n(ℝ) 의 괄호를 좌표로 계산하는 것은 1438–1487행이다. 왼쪽 불변 벡터장과 항등원의 접공간의 동형은 1397–1415행, 예시 '벡터공간과 이산군'의 벡터공간은 1434–1436행에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
다양체와 매끄러운 사상은 [[abstract-smooth-manifold|매끄러운 다양체]]와 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것이고, 벡터장과 리 괄호는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]], 리 대수와 그 준동형은 [[lie-algebra|리 대수]]의 것이다.

**리 군.** [[group|군]] $G$가 다양체이기도 하고, $(g, h)$를 $gh$로 보내는 $\mu : G \times G \to G$와 $g$를 $g^{-1}$로 보내는 $G \to G$가 매끄러울 때 $G$를 **리 군**(Lie group)이라 한다. 항등원을 $e$로 쓴다. $g \in G$에 대하여 $L_g(h) = gh$, $R_g(h) = hg$로 둔다. $L_g$와 $R_g$는 미분동형이고 역은 $L_{g^{-1}}$, $R_{g^{-1}}$이다. 리 군 사이의 매끄러운 [[group-homomorphism|군 준동형]]을 **리 군 준동형**이라 하고, 전단사이며 역함수도 매끄러운 리 군 준동형을 **리 군의 동형사상**이라 한다.

**왼쪽 불변 벡터장.** $X \in \mathfrak{X}(G)$가 모든 $g, h \in G$에서
$$
d_hL_g(X_h) = X_{gh}
$$
를 만족하면 $X$를 **왼쪽 불변**(left-invariant)이라 한다. $v \in T_eG$에 대하여 $g$에서의 값이 $d_eL_g(v)$인 것을 $X^v$로 쓴다.

$G$는 $n$차원 리 군이다. 다음이 성립한다.

1. (왼쪽 불변 벡터장) $v \in T_eG$이면 $X^v$는 매끄러운 왼쪽 불변 벡터장이고 완비이다. $v$를 $X^v$로 보내는 것은 $T_eG$에서 왼쪽 불변 벡터장 전체의 공간으로 가는 선형 동형사상이고, 역은 $X$를 $X_e$로 보낸다. $n \ge 1$이면 $G$는 [[tangent-bundle-of-an-abstract-manifold|평행화 가능]]하다.
2. (리 대수) 왼쪽 불변 벡터장의 리 괄호는 왼쪽 불변이다. $v, w \in T_eG$에 대하여
   $$
   [v, w] = [X^v, X^w]_e
   $$
   로 두면 $T_eG$는 $\mathbb{R}$ 위의 $n$차원 리 대수이고 $[X^v, X^w] = X^{[v,w]}$이다. 이것을 $G$의 **리 대수**라 하고 $\mathfrak{g}$로 쓴다. 리 군 $H$, $K$의 리 대수는 $\mathfrak{h}$, $\mathfrak{k}$로 쓴다.
3. (전단사이고 계수가 일정한 사상) $M$, $N$이 다양체이고 $F : M \to N$이 매끄러운 전단사이며 모든 점에서 계수가 같으면 $F$는 미분동형이다.
4. (준동형) $\varphi : G \to H$가 리 군 준동형이라 하자.
   - (i) $\varphi$의 계수는 모든 점에서 같다. $\varphi$가 단사이면 잠김이고, 전단사이면 리 군의 동형사상이다.
   - (ii) $v \in \mathfrak{g}$이면 $X^v$와 $X^{d_e\varphi(v)}$는 $\varphi$-관련이다. $d_e\varphi : \mathfrak{g} \to \mathfrak{h}$는 리 대수 준동형이다.
   - (iii) $\varphi$의 계수가 $r$이면 $\operatorname{Ker} \varphi$는 $G$의 닫힌 $n - r$차원 부분다양체이고 $T_e\operatorname{Ker} \varphi = \ker d_e\varphi$이다.
5. (단위원의 연결 성분) $e$를 포함하는 $G$의 연결 성분을 $G_0$이라 하자.
   - (i) $G_0$은 열린집합이면서 닫힌집합인 정규부분군이고, $G$의 연결 성분은 잉여류 $gG_0$이며 가산 개이다.
   - (ii) $G$의 열린 부분군은 닫혀 있고 $G_0$을 포함한다. $U$가 $G$에서 $e$의 근방이면 $U$가 [[subgroup-generated-by-a-subset|생성하는 부분군]] $\langle U \rangle$는 열린 부분군이다. 따라서 $U \subseteq G_0$이면 $\langle U \rangle = G_0$이다.
6. (곱) $H$가 리 군이면 $G \times H$는 리 군이다. 사영의 미분으로 $T_{(e,e)}(G \times H)$를 $\mathfrak{g} \times \mathfrak{h}$와 같은 것으로 볼 때
   $$
   \begin{aligned}
   &[(v, v'), (w, w')] \\
   &\quad = ([v, w], [v', w'])
   \end{aligned}
   $$
   이다.
7. (부분다양체인 부분군) $S$가 $G$의 부분군이라 하자.
   - (i) $e$의 어떤 열린 근방 $U$에 대하여 $S \cap U$가 $G$의 $k$차원 부분다양체이면 $S$는 $G$의 $k$차원 부분다양체이다.
   - (ii) $S$가 $G$의 부분다양체이면 $S$는 $G$에서 닫혀 있고, 부분다양체의 구조로 리 군이며, 포함사상은 리 군 준동형이고, $T_eS$는 $\mathfrak{g}$의 부분 리 대수이다. 특히 $G$의 열린 부분군은 리 군이다.
8. (일반선형군) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n \ge 1$이면, 행렬의 공간의 열린 부분집합인 $GL_n(F)$는 리 군이고 $T_{I_n}GL_n(F) = M_{n \times n}(F)$이다. $A \in M_{n \times n}(F)$이면 $X^A_P = PA$이고
   $$
   [A, B] = AB - BA
   $$
   이다. 곧 $GL_n(F)$의 리 대수는 $\mathbb{R}$ 위로 본 $\mathfrak{gl}_n(F)$이다.
:::

:::english
A **Lie group** is a group $G$ that is also a smooth manifold for which multiplication and inversion are smooth. A vector field $X$ on $G$ is **left-invariant** if $d_hL_g(X_h) = X_{gh}$ for all $g, h$. For $v \in T_eG$ let $X^v_g = d_eL_g(v)$. Let $\dim G = n$.

1. (Left-invariant fields) The fields $X^v$ are smooth, left-invariant and complete, and $v \to X^v$ is a linear isomorphism onto the space of left-invariant fields. If $n \ge 1$, $G$ is parallelizable.
2. (The Lie algebra) The bracket $[v, w] = [X^v, X^w]_e$ makes $\mathfrak{g} = T_eG$ an $n$-dimensional real Lie algebra, and $[X^v, X^w] = X^{[v,w]}$.
3. (Bijections of constant rank) A smooth bijection of constant rank between manifolds is a diffeomorphism.
4. (Homomorphisms) A Lie group homomorphism $\varphi : G \to H$ has constant rank $r$; it is an immersion if injective and an isomorphism of Lie groups if bijective. The fields $X^v$ and $X^{d_e\varphi(v)}$ are $\varphi$-related and $d_e\varphi$ is a Lie algebra homomorphism. The kernel is a closed submanifold of dimension $n - r$ with tangent space $\ker d_e\varphi$ at $e$.
5. (Identity component) The component $G_0$ of $e$ is an open and closed normal subgroup, its cosets are the components of $G$, and there are countably many. Every open subgroup is closed and contains $G_0$; every neighbourhood of $e$ inside $G_0$ generates $G_0$.
6. (Products) $G \times H$ is a Lie group with Lie algebra $\mathfrak{g} \times \mathfrak{h}$, the bracket being taken componentwise.
7. (Subgroups that are submanifolds) If a subgroup $S$ is a $k$-dimensional submanifold near $e$, it is one everywhere. A subgroup that is a submanifold is closed and is a Lie group, and $T_eS$ is a Lie subalgebra of $\mathfrak{g}$.
8. (General linear groups) $GL_n(F)$ is a Lie group with $T_{I_n}GL_n(F) = M_{n \times n}(F)$, $X^A_P = PA$ and $[A, B] = AB - BA$.
:::

## 직관

리 군에서는 어느 점에서 보나 둘레의 모양이 같습니다. 왼쪽 곱 $L_g$가 항등원의 둘레를 $g$의 둘레로 그대로 옮겨 주기 때문입니다. 그래서 군 전체에 걸친 질문이 항등원의 접공간이라는 유한차원 벡터공간의 질문으로 줄어듭니다. 왼쪽 불변 벡터장은 항등원에서 화살표 하나를 그린 뒤 그것을 모든 점으로 옮겨 놓은 것입니다.

항등원의 접공간은 벡터공간일 뿐이지만, 그 원소가 저마다 군 전체의 벡터장을 정하므로 벡터장의 괄호를 물려받습니다. 군의 곱이 교환되지 않는 정도가 이 괄호에 적힙니다. 행렬군에서는 그것이 이미 알고 있는 $AB - BA$입니다.

준동형은 항등원에서 하는 일을 모든 점에서 되풀이합니다. 그래서 계수가 일정하고, 계수가 일정한 사상에 대한 정리를 모두 쓸 수 있습니다.

## 증명

:::idea
$\varphi \circ L_g = L_{\varphi(g)} \circ \varphi$를 미분하면 $g$에서의 일이 $e$에서의 일로 바뀐다.
:::

:::hint
(1)의 완비성: $X^v$의 $e$에서의 적분곡선을 $L_g$로 옮기면 $g$에서의 적분곡선이다. 그러면 최대 적분곡선의 정의역은 점에 따라 얼마나 작아질 수 있는가?
:::

:::hint
(7)에서 $S$가 닫혀 있다는 것: $g$가 $S$의 폐포에 들고 $U$가 $e$의 근방이면 $gU^{-1}$은 $S$와 만난다.
:::

:::proof
**(1).** $X^v$의 왼쪽 불변성은 $L_g \circ L_h = L_{gh}$와 연쇄법칙에서 나온다. $\gamma : (-\varepsilon, \varepsilon) \to G$를 $\gamma(0) = e$, $\gamma'(0) = v$인 곡선이라 하자. $f \in C^\infty(G)$이면
$$
(X^vf)(g) = \frac{d}{dt}\Big|_{t=0} f(g\gamma(t))
$$
이고, $(t, g)$를 $f(g\gamma(t))$로 보내는 함수는 매끄러우므로 $X^vf$는 매끄럽다. 도함수로 본 벡터장과 리 괄호의 (1)에 의해 $X^v$는 매끄럽다. $v$에서 $X^v$로 가는 것은 선형이고 $X^v_e = v$이므로 단사이며, $X$가 왼쪽 불변이면 $X_g = d_eL_g(X_e)$이므로 $X = X^{X_e}$이다. $v_1, \dots, v_n$이 $T_eG$의 기저이면 $X^{v_1}, \dots, X^{v_n}$은 점마다 기저이므로 $G$는 평행화 가능하다.

$X^v$의 $e$에서의 최대 적분곡선의 정의역은 어떤 $(-\varepsilon, \varepsilon)$을 포함한다. $X^v$는 자기 자신과 $L_g$-관련이므로 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 (6)에 의해 $g$에서의 정의역도 $(-\varepsilon, \varepsilon)$을 포함한다. 같은 항목의 (5)의 (ii)에 의해 $X^v$는 완비이다.

**(2).** $X$, $Y$가 왼쪽 불변이면 각각 자기 자신과 $L_g$-관련이므로 도함수로 본 벡터장과 리 괄호의 (4)의 (i)에 의해 $[X, Y]$도 그렇다. 그래서 $[X^v, X^w]$는 왼쪽 불변이고 (1)에 의해 $X^{[v,w]}$이다. 쌍선형, 교대, 야코비 항등식은 벡터장의 괄호의 것(같은 항목의 (3)의 (i))을 $e$에서 읽은 것이다.

**(3).** $M$이 공집합이면 분명하다. $M$, $N$의 차원을 $m$, $n$이라 하자. [[constant-rank-theorem|계수 정리]]의 (5)에 의해 $F$는 잠김이고 $m \le n$이다. $m < n$이라 하자. $N$의 공집합이 아닌 차트 $(V, y)$를 잡으면 $F^{-1}(V)$는 $m$차원 다양체이고 $y \circ F : F^{-1}(V) \to \mathbb{R}^n$의 상은 $F$가 전사이므로 공집합이 아닌 열린집합 $y(V)$이다. 이것은 상의 여집합이 조밀하다는 [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (1)에 어긋난다. 따라서 $m = n$이고 모든 점에서 미분이 동형사상이므로 $F$는 전단사인 국소 미분동형, 곧 미분동형이다(다양체 사이의 매끄러운 사상의 (4)의 (i)).

**(4).** $\varphi \circ L_g = L_{\varphi(g)} \circ \varphi$를 $e$에서 미분하면
$$
\begin{aligned}
&d_g\varphi \circ d_eL_g \\
&\quad = d_eL_{\varphi(g)} \circ d_e\varphi
\end{aligned}
$$
이다. $d_eL_g$와 $d_eL_{\varphi(g)}$는 동형사상이므로 $g$에서의 계수는 $e$에서의 계수와 같다. 단사이면 계수 정리의 (5)에 의해 잠김이고, 전단사이면 (3)에 의해 미분동형이다. 위의 식을 $v$에 쓰면 $d_g\varphi(X^v_g) = X^{d_e\varphi(v)}_{\varphi(g)}$이므로 (ii)의 첫 문장을 얻고, 관련된 벡터장의 괄호는 관련되므로 $d_e\varphi([v, w]) = [d_e\varphi(v), d_e\varphi(w)]$이다. (iii)은 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (4)를 $\operatorname{Ker} \varphi = \varphi^{-1}(\{e\})$에 쓴 것이다.

**(5).** 매끄러운 다양체의 (3)의 (iii)에 의해 $G$의 연결 성분은 열린집합이고 가산 개이다. 연결 성분은 닫힌집합이기도 하다([[connected-component|연결 성분]]의 (5)). 위상동형사상은 연결 성분을 연결 성분으로 보낸다. $g \in G_0$이면 $L_{g^{-1}}(G_0)$은 $g^{-1}g = e$를 품는 연결 성분이므로 $G_0$이다. 그래서 $g, h \in G_0$이면 $g^{-1}h \in G_0$이고 $G_0$은 부분군이다. $g \in G$이면 $gG_0g^{-1}$은 $e$를 품는 연결 성분이므로 $G_0$이고, $gG_0$은 $g$를 품는 연결 성분이다.

$S$가 열린 부분군이면 $S$가 아닌 왼쪽 잉여류는 모두 열려 있으므로 $S$의 여집합은 열려 있다. $G_0$은 연결이고 $S \cap G_0$은 $G_0$에서 열려 있으면서 닫혀 있고 $e$를 품으므로 $G_0 \subseteq S$이다. $U$가 $e$의 근방이면 $e \in U' \subseteq U$인 열린집합 $U'$이 있고, $g \in \langle U \rangle$이면 $gU' \subseteq \langle U \rangle$이므로 $\langle U \rangle$는 열려 있다. $U \subseteq G_0$이면 $\langle U \rangle \subseteq G_0$이다.

**(6).** 곱의 연산은 성분의 연산이므로 다양체 사이의 매끄러운 사상의 (3)에 의해 매끄럽다. 두 사영은 리 군 준동형이므로 (4)의 (ii)에 의해 그 미분은 괄호를 지키고, 두 미분을 모은 것이 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (6)의 동형사상이다.

**(7).** (i) $s \in S$이면 $S \cap sU = s(S \cap U)$이고 이것은 미분동형 $L_s$의 상이므로 $sU$에서 $k$차원 부분다양체이다. 조각 차트가 $S$의 점마다 있으므로 $S$는 부분다양체이다.

(ii) $e$를 품는 조각 차트 $(U, x)$를 잡으면 $S \cap U$는 $x$의 좌표 몇 개가 $0$인 곳이므로 $U$에서 닫혀 있다. $g$가 $S$의 폐포에 든다고 하자. $gU^{-1} = \{gu^{-1} : u \in U\}$는 $g$의 열린 근방이므로 $s = gu^{-1} \in S$인 $u \in U$가 있고 $s^{-1}g = u \in U$이다. $L_{s^{-1}}$은 위상동형사상이고 $S$를 $S$로 보내므로 $u$도 $S$의 폐포에 든다. $U$가 열려 있으므로 $u$는 $U$에서 $S \cap U$의 폐포에 들고, 따라서 $u \in S$이며 $g = su \in S$이다.

$\mu$를 $S \times S$로 제한한 것은 매끄럽고 값이 $S$에 들므로, $S$의 초기 성질(부분다양체와 잠긴 부분다양체의 (2)의 (i))에 의해 $S \times S \to S$로 매끄럽다. 역원도 같다. 포함사상은 단사인 리 군 준동형이므로 (4)의 (ii)에 의해 $T_eS$는 부분 리 대수이다.

**(8).** $GL_n(F)$는 $M_{n \times n}(F)$에서 열려 있다([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (iii)). 곱의 성분은 다항식이고 역행렬의 성분은 행렬식의 역수와 다항식의 곱이므로 둘 다 매끄럽다. $L_P$는 선형사상의 제한이므로 $X^A_P = d_{I_n}L_P(A) = PA$이다. 좌표로 쓰면 벡터장 $X^A$의 성분은 $P$의 선형함수이고, 성분으로 쓴 괄호의 공식(도함수로 본 벡터장과 리 괄호의 (3)의 (ii))은 $X^B$의 성분을 $X^A$의 방향으로 미분한 것에서 $X^A$의 성분을 $X^B$의 방향으로 미분한 것을 뺀 것이다. 따라서
$$
\begin{aligned}
[X^A, X^B]_P &= (PA)B - (PB)A \\
&= P(AB - BA)
\end{aligned}
$$
이고, $P = I_n$에서 읽으면 된다.
:::

## 예시와 반례

:::example[벡터공간과 이산군]
덧셈군 $\mathbb{R}^n$은 리 군입니다. $L_a$는 평행이동이므로 왼쪽 불변 벡터장은 계수가 상수인 벡터장이고 리 대수의 괄호는 $0$입니다. 원소가 가산 개인 군에 이산위상을 주면 $0$차원 리 군이고 리 대수는 $\{0\}$입니다. 비가산인 군은 이산위상으로는 리 군이 아닙니다. 다양체는 가산 아틀라스를 가져야 하기 때문입니다.
:::

:::example[행렬식과 특수선형군]
$\det : GL_n(\mathbb{R}) \to GL_1(\mathbb{R})$은 리 군 준동형이고 $I_n$에서의 미분은 $\operatorname{tr}$입니다. (4)에 의해 $\det$의 계수는 모든 점에서 $1$이고, $SL_n(\mathbb{R})$은 $n^2 - 1$차원의 닫힌 부분다양체인 리 군이며 그 리 대수는 대각합이 $0$인 행렬 전체입니다. 앞 강의에서 행렬 지수로 정한 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 것과 같습니다.
:::

:::counterexample[곱이 매끄럽지 않은 구조]
덧셈군 $\mathbb{R}$에 $t$를 $t^3$으로 보내는 차트 하나로 정한 다양체의 구조를 주면, 위상은 보통 위상이고 덧셈은 연속이지만 리 군이 아닙니다. 이 좌표에서 덧셈은 $(a, b)$를 $(a^{1/3} + b^{1/3})^3$으로 보내고, $b = 1$을 정하면 $a = 0$에서 미분가능하지 않습니다.
:::

:::counterexample[0 이 아닌 실수의 곱셈군]
$G = GL_1(\mathbb{R})$은 $0$이 아닌 실수의 곱셈군이고 $G_0 = (0, \infty)$입니다. $1$의 근방 $(\frac{1}{2}, 2)$가 생성하는 부분군은 $G_0$이고 $-1$을 품지 않습니다.
:::

## 확인 질문

:::check[군 $G$가 다양체이고 곱 $\mu$가 매끄러우면, 역원을 주는 사상이 매끄럽다는 것을 따로 가정해야 하는가?]
가정하지 않아도 됩니다. $\Theta(g, h) = (g, gh)$는 $G \times G$의 매끄러운 전단사이고, $L_g$와 $L_{g^{-1}}$이 매끄러우므로 $L_g$는 미분동형입니다. $d\Theta(v, w)$의 첫 성분은 $v$이고 $v = 0$이면 둘째 성분은 $dL_g(w)$이므로 미분은 단사이고, 따라서 동형사상입니다. 그래서 $\Theta$는 미분동형이며, $\Theta^{-1}(g, e) = (g, g^{-1})$입니다.
:::

:::check[$X^v$ 대신 오른쪽 곱으로 옮긴 벡터장 $d_eR_g(v)$를 쓰면 괄호는 어떻게 되는가?]
$GL_n(F)$에서는 $P$에서의 값이 $AP$인 벡터장이고, 같은 계산으로 괄호는 $B(AP) - A(BP) = -(AB - BA)P$입니다. 부호가 반대인 리 대수를 얻습니다. 이 강의는 왼쪽 불변 벡터장을 씁니다.
:::
