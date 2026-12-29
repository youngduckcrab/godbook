---
title: 근계에서 만든 단순 리 대수
title_en: The Simple Lie Algebra of a Root System
aliases: [단순 리 대수의 존재 정리, 근계마다 있는 반단순 리 대수, existence theorem for semisimple Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 기약 근계에서 만든 선형사상들이 생성하는 리 대수는 단순하고, 그 근계는 처음의 근계와 동형이며, 차원은 근계의 계수와 근의 개수의 합이다. 따라서 모든 근계는 어떤 복소 반단순 리 대수의 근계이다.
requires: [root-system, irreducible-root-system, cartan-matrix-of-a-root-system, matrices-attached-to-a-root-system, ideals-and-centralizers-in-a-lie-algebra, irreducible-linear-lie-algebra, root-system-of-a-semisimple-lie-algebra, sl2-triple-of-a-root, radical-of-a-lie-algebra, toral-subalgebra, simple-root-vector-generators, simple-lie-algebra, simplicity-and-irreducible-root-systems, simple-reflections-and-height, base-of-a-root-system, invertible-matrix-over-a-field, trace-of-linear-map-over-a-field, admissible-unit-vectors, tree, bipartite-iff-no-odd-cycle, commuting-diagonalizable-maps-over-c, cartan-matrix-determines-the-root-system, root-spaces-are-one-dimensional, direct-sum-of-lie-algebras, decomposition-into-simple-ideals, isomorphism-theorem-for-semisimple-lie-algebras]
proof: full
sources:
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "Section 3, Remark 3.1, p.5, Section 4, Lemma 4.1, Lemma 4.2, p.6–7, Proposition 4.3, p.7, Lemma 4.4, Lemma 4.5, Theorem 4.6, p.8, Section 5 의 Lemma 5.1 앞의 글, p.10"
    checked: original
    note: "e_i, f_i 가 생성하는 리 대수가 공간에 기약으로 작용하고, 그래서 반단순이며, 삼각분해를 거쳐 근계가 처음의 것이라는 짜임이 출처와 같다. 출처는 기약성을 보일 때 카르탕 행렬의 대각선 밖의 부호를 바꾼 행렬의 행렬식이 0 이 아니라는 것을 쓰고, 이것을 카르탕 행렬의 분류로 확인한다. 이 항목은 딘킨 도형이 숲이라 꼭짓점을 두 색으로 칠할 수 있다는 것에서 이것을 얻는다. 이어진 두 꼭짓점에서 부호가 다른 함수는 출처의 5절에도 나오지만 다른 목적에 쓰이고, 그것으로 행렬식을 비교하는 방법은 같은 저자의 책 Exercise 3.2.7 의 힌트에 있다. 대각합이 0 이라는 것도 다르게 보인다. 출처는 기저를 높이의 순서로 늘어놓아 e_i 와 f_i 를 삼각행렬로 만들고, 이 항목은 e_i 와 f_i 가 괄호의 상수배라는 것을 쓴다."
  - ref: etingof-lie-groups
    loc: "24절 Construction of a semisimple Lie algebra from a Dynkin diagram, 24.2 The Serre presentation for semisimple Lie algebras, Theorem 24.2, p.123–125"
    checked: original
    note: "같은 존재 정리를 생성원과 관계식으로 정의한 리 대수에서 얻는다. 단순이라는 것의 증명도 다르다. 출처는 아이디얼이 어떤 e_i 를 품는다는 것과 도형의 연결을 쓰고, 이 항목은 근계가 기약이라는 것에서 바로 얻는다. 기약이 아닌 근계를 기약 성분마다의 리 대수의 직합으로 다루는 것은 (4)와 같다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 3, 3.2 Finite root systems, Exercise 3.2.7, p.130, 3.3 A glimpse of Kac–Moody theory, Lemma 3.3.3, p.139, Lemma 3.3.4, p.139–140, Lemma 3.3.6, p.140–141, Proposition 3.3.8, p.142, Theorem 3.3.13, p.145, 3.4 Using computers: CHEVIE and ChevLie, Table 9, p.149; Chapter 2, 2.3 The Weyl group, Exercise 2.3.15, p.71"
    checked: original
    note: "Theorem 3.3.13 이 같은 행렬로 얻는 존재 정리이다. 출처는 공간에 기약으로 작용한다는 것을 거치지 않고, 삼각분해와 카르탕 행렬의 행렬식이 0 이 아니라는 것에서 카르탕–킬링 유형이라는 것을 바로 얻는다. Exercise 2.3.15 는 숲의 꼭짓점을 두 조각으로 나누어 이어진 두 꼭짓점에서 부호가 바뀌는 함수를 만드는 문제이고, Exercise 3.2.7 은 카르탕 행렬과 성분에 절댓값을 씌운 행렬의 행렬식이 같다는 문제이다. 힌트는 한쪽 조각의 단순근의 부호를 바꾸는 것이며, (1)의 증명과 예 '절댓값을 씌운 행렬과 두 색' 의 방법과 같다. Table 9 는 예 '$\\mathrm{G}_2$형의 단순 리 대수' 의 14차 행렬 네 개를 성분까지 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근계, 계수, $n(v, \alpha)$, 근계의 동형사상은 [[root-system|근계]], 기약은 [[irreducible-root-system|기약 근계와 가장 높은 근]], 번호 붙인 밑과 카르탕 행렬은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], $V$와 그 기저 $u_j$, $v_\alpha$, 사상 $e_i$, $f_i$, $h_i$는 [[matrices-attached-to-a-root-system|근계에서 만든 행렬]], 생성하는 부분 리 대수는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], $V$에 기약으로 작용한다는 말은 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]], 리 대수의 근계와 $h_\alpha$는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]와 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 것이다.

$\Phi$가 유한차원 실내적공간 $E$ 안의 기약 근계이고 $\alpha_1, \dots, \alpha_\ell$이 $\Phi$의 번호 붙인 밑이며 $C = (c_{ij})$가 그 카르탕 행렬이라 하자. $V$와 $e_i, f_i, h_i \in L(V, V)$를 $\Phi$와 이 밑에서 만든 것이라 하고,
$$
\begin{gathered}
e_1, \dots, e_\ell, f_1, \dots, f_\ell\text{이 생성하는} \\
L(V, V)\text{의 부분 리 대수를 } \mathfrak{g}
\end{gathered}
$$
라 하자. $\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(h_1, \dots, h_\ell)$로 둔다. 다음이 성립한다.

1. (기약과 반단순) $h_1, \dots, h_\ell$은 일차독립이고 $\mathfrak{t} \subseteq \mathfrak{g}$이다. $\mathfrak{g}$는 $V$에 기약으로 작용하고, $\mathfrak{g}$의 모든 원소의 대각합은 $0$이다. 따라서 $\mathfrak{g}$는 $\mathbb{C}$ 위의 유한차원 [[radical-of-a-lie-algebra|반단순]] 리 대수이다.
2. (근계) $\mathfrak{t}$는 $\mathfrak{g}$의 [[toral-subalgebra|극대 토랄 부분대수]]이다. $v \in E$에 대하여 모든 $i$에서 $\dot{v}(h_i) = n(v, \alpha_i)$인 $\dot{v} \in \mathfrak{t}^\vee$이 정확히 하나 있고, $\mathfrak{t}$에 관한 $\mathfrak{g}$의 근의 집합은 $\{\dot{\alpha} : \alpha \in \Phi\}$이다. $v$를 $\dot{v}$로 보내는 함수는 $\Phi$에서 $\mathfrak{t}$에 관한 $\mathfrak{g}$의 근계로의 동형사상이다. $\dot{\alpha}_1, \dots, \dot{\alpha}_\ell$은 $\mathfrak{g}$의 근계의 번호 붙인 밑이고 그 카르탕 행렬은 $C$이며, $h_{\dot{\alpha}_i} = h_i$이고, $e_i$, $f_i$는 이 단순근들에 관한 $\mathfrak{g}$의 [[simple-root-vector-generators|단순근 벡터 생성원]]이다.
3. (단순) $\mathfrak{g}$는 [[simple-lie-algebra|단순 리 대수]]이고
   $$
   \dim_{\mathbb{C}} \mathfrak{g} = \ell + |\Phi|
   $$
   이다.
4. (존재 정리) $\Psi$가 근계이면 $\mathbb{C}$ 위의 유한차원 반단순 리 대수 $L$과 그 극대 토랄 부분대수 $\mathfrak{t}_L$이 있어 $\mathfrak{t}_L$에 관한 $L$의 근계가 $\Psi$와 동형이다. $\Psi$는 기약이 아니어도 되고 공집합이어도 된다. $\Psi$의 계수를 $\ell$이라 하면 $\dim_{\mathbb{C}} L = \ell + |\Psi|$이고, 이런 $L$은 모두 서로 리 대수로서 동형이다.
:::

:::english
Root systems, ranks, $n(v, \alpha)$ and isomorphisms of root systems, irreducibility, numbered bases and Cartan matrices, the space $V$ with its basis $u_j$, $v_\alpha$ and the maps $e_i$, $f_i$, $h_i$, generated subalgebras, irreducible action on $V$, the root system of a Lie algebra and the elements $h_\alpha$ are as defined earlier.

Let $\Phi$ be an irreducible root system in a finite-dimensional real inner product space $E$, let $\alpha_1, \dots, \alpha_\ell$ be a numbered base of $\Phi$ and $C = (c_{ij})$ its Cartan matrix. Let $V$ and $e_i, f_i, h_i \in L(V, V)$ be those built from $\Phi$ and this base, and let $\mathfrak{g}$ be the subalgebra of $L(V, V)$ generated by $e_1, \dots, e_\ell, f_1, \dots, f_\ell$. Put $\mathfrak{t} = \operatorname{span}_{\mathbb{C}}(h_1, \dots, h_\ell)$. The following hold.

1. (Irreducible and semisimple) $h_1, \dots, h_\ell$ are linearly independent and $\mathfrak{t} \subseteq \mathfrak{g}$. The Lie algebra $\mathfrak{g}$ acts irreducibly on $V$, and every element of $\mathfrak{g}$ has trace $0$. Hence $\mathfrak{g}$ is a finite-dimensional semisimple Lie algebra over $\mathbb{C}$.
2. (Root system) $\mathfrak{t}$ is a maximal toral subalgebra of $\mathfrak{g}$. For each $v \in E$ there is exactly one $\dot{v} \in \mathfrak{t}^\vee$ with $\dot{v}(h_i) = n(v, \alpha_i)$ for all $i$, and the set of roots of $\mathfrak{g}$ with respect to $\mathfrak{t}$ is $\{\dot{\alpha} : \alpha \in \Phi\}$. The function sending $v$ to $\dot{v}$ is an isomorphism from $\Phi$ to the root system of $\mathfrak{g}$ with respect to $\mathfrak{t}$. The sequence $\dot{\alpha}_1, \dots, \dot{\alpha}_\ell$ is a numbered base of the root system of $\mathfrak{g}$ with Cartan matrix $C$, we have $h_{\dot{\alpha}_i} = h_i$, and $e_i$, $f_i$ are Chevalley generators of $\mathfrak{g}$ for these simple roots.
3. (Simple) $\mathfrak{g}$ is a simple Lie algebra, and $\dim_{\mathbb{C}} \mathfrak{g} = \ell + |\Phi|$.
4. (Existence theorem) If $\Psi$ is a root system, there are a finite-dimensional semisimple Lie algebra $L$ over $\mathbb{C}$ and a maximal toral subalgebra $\mathfrak{t}_L$ of $L$ such that the root system of $L$ with respect to $\mathfrak{t}_L$ is isomorphic to $\Psi$. Here $\Psi$ need not be irreducible and may be empty. If $\ell$ is the rank of $\Psi$, then $\dim_{\mathbb{C}} L = \ell + |\Psi|$, and all such $L$ are isomorphic to one another as Lie algebras.
:::

## 직관

앞에서 만든 사상 $e_i$, $f_i$는 반단순 리 대수의 생성원이 만족해야 할 관계식을 만족합니다. 그런데 관계식을 만족하는 것과 정말로 원하는 리 대수를 생성하는 것은 다른 일입니다. 너무 크거나 반단순이 아닐 수도 있습니다. 여기서 그런 일이 없다는 것을 확인합니다.

반단순이라는 것은 뜻밖에 쉬운 길로 옵니다. 행렬로 된 리 대수가 기약으로 작용하고 대각합이 모두 $0$이면 반단순이라는 판정이 있기 때문입니다. 그래서 할 일은 $V$ 안에 닫힌 조각이 없다는 것을 보이는 것입니다. 근의 자리 하나에 닿기만 하면 $e_i$와 $f_i$를 따라 어느 자리로든 갈 수 있습니다. 걱정되는 것은 $u_j$들만으로 된 조각이 갇혀 있는 경우입니다. 갇힌 벡터가 있다면 절댓값을 씌운 카르탕 행렬이 가역이 아니어야 합니다. 딘킨 도형에는 사이클이 없으므로 꼭짓점을 두 색으로 칠할 수 있고, 한 색의 부호를 바꾸면 절댓값을 씌운 행렬이 원래의 카르탕 행렬로 돌아옵니다. 카르탕 행렬은 가역이므로 갇힌 벡터는 없습니다.

근계를 읽는 것은 이제 어렵지 않습니다. $e_i$들의 괄호는 단순근을 거듭 더한 자리에 있고, $f_i$들의 괄호는 그 반대쪽에 있습니다. 그래서 $\mathfrak{t}$와 교환하는 것은 $\mathfrak{t}$뿐이고, 단순근 사이의 정수는 처음에 넣은 $c_{ij}$입니다. 카르탕 행렬이 같으면 근계가 같으므로, 넣은 근계가 그대로 나옵니다.

## 증명

:::idea
먼저 $\mathfrak{g}$가 $V$에 기약으로 작용한다는 것을 보인다. $\mathfrak{t}$의 원소 하나로 근의 자리를 서로 떼어 놓으면, 닫힌 부분공간은 어떤 $v_\alpha$를 포함하거나 $u_j$들의 공간 안에 있다. 뒤의 경우는 $(|c_{ij}|)$가 가역이라 일어나지 않는다. 그래서 $\mathfrak{g}$는 반단순이다. 이어서 $\mathfrak{g}$가 $f$들의 괄호, $\mathfrak{t}$, $e$들의 괄호로 생성되는 벡터공간임을 보이고 근을 읽는다. 카르탕 행렬이 $C$이므로 근계는 $\Phi$와 동형이다.
:::

:::hint
$e_i = \frac{1}{2}[h_i, e_i]$이므로 $e_i$의 대각합은 $0$이다.
:::

:::hint
딘킨 도형의 그래프는 숲이므로, 이웃한 꼭짓점의 부호가 다르게 $\varepsilon_i \in \{1, -1\}$을 정할 수 있다. 이때 모든 $i$, $j$에서 $|c_{ij}| = \varepsilon_i\varepsilon_jc_{ij}$이다.
:::

:::hint
$\mathfrak{n}^+$, $\mathfrak{n}^-$를 $e$들과 $f$들이 생성하는 부분 리 대수라 하면, $\mathfrak{n}^- + \mathfrak{t} + \mathfrak{n}^+$는 $e_i$와 $f_i$의 괄호로 닫혀 있다.
:::

:::proof
"행렬의 (n)"은 [[matrices-attached-to-a-root-system|근계에서 만든 행렬]], "카르탕의 (n)"은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], "생성의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "성분의 (n)"은 [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]], "단순근의 (n)"은 [[simple-reflections-and-height|단순근의 반사와 근의 높이]]의 (n)이다. $n(v, \alpha_i)$는 $v$에 대하여 선형이다. $\alpha_1, \dots, \alpha_\ell$은 $E$의 기저이므로([[base-of-a-root-system|근계의 밑]]의 (4)의 (i))
$$
\begin{gathered}
v \in E\text{이고 모든 } i\text{에서} \\
n(v, \alpha_i) = 0\text{이면} \\
v = 0_E
\end{gathered} \qquad (\text{가})
$$
이다. 이런 $v$는 $E$의 모든 벡터와 직교하기 때문이다.

**1의 증명.** *일차독립과 대각합.* 행렬의 (3)에 의해 $h_i = [e_i, f_i] \in \mathfrak{g}$이다. $x_1, \dots, x_\ell \in \mathbb{C}$이고 $\sum_i x_ih_i = o$이면, $v_{\alpha_j}$에서의 값을 보아 모든 $j$에서 $\sum_i x_ic_{ij} = 0$이다. $\det C \ne 0$이므로(카르탕의 (3)) $C$는 $\mathbb{C}$ 위에서도 [[invertible-matrix-over-a-field|가역]]이고, 모든 $x_i$는 $0$이다. 다음으로 $c_{ii} = 2$이므로 $e_i = \frac{1}{2}[h_i, e_i]$, $f_i = -\frac{1}{2}[h_i, f_i]$이다. 생성의 (5)의 (ii)에 의해 $\mathfrak{g}$의 원소는 $e_i$, $f_i$들의 되풀이한 괄호의 일차결합이므로, 모두 $L(V, V)$의 두 원소의 괄호의 일차결합이다. 괄호의 대각합은 $0$이므로([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)) $\mathfrak{g}$의 모든 원소의 대각합은 $0$이다.

*절댓값을 씌운 행렬.* 딘킨 도형의 그래프를 $G$라 하자. [[admissible-unit-vectors|허용된 단위벡터의 열]]의 (2)와 (9)에 의해 $G$는 [[tree|숲]]이고, 사이클이 없으므로 [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해 이분 그래프이다. 이분할의 한쪽 꼭짓점에 $\varepsilon_i = 1$, 다른 쪽 꼭짓점에 $\varepsilon_i = -1$을 준다. $i \ne j$이고 $c_{ij} \ne 0$이면 $i$와 $j$는 인접하므로 $\varepsilon_i\varepsilon_j = -1$이고 $c_{ij} < 0$이다. $c_{ii} = 2$이고 $\varepsilon_i\varepsilon_i = 1$이다. 그러므로 모든 $i$, $j$에서
$$
|c_{ij}| = \varepsilon_i\varepsilon_jc_{ij} \qquad (\text{나})
$$
이다.

*기약.* $U$가 $V$의 부분공간이고 $U \ne \{0_V\}$이며 $\mathfrak{g}$의 모든 원소에 대하여 불변이라 하자. $U = V$를 보이면 된다. $\Phi$의 원소와, 서로 다른 두 근의 차는 유한 개이고 $0_E$가 아니므로, [[base-of-a-root-system|근계의 밑]]의 (1)에 의해 이들 모두와 내적이 $0$이 아닌 $t \in E$가 있다. $\frac{2}{\langle \alpha_i, \alpha_i \rangle}\alpha_i$($1 \le i \le \ell$)도 $E$의 기저이므로 실수 $t_1, \dots, t_\ell$로 $t = \sum_i t_i\frac{2}{\langle \alpha_i, \alpha_i \rangle}\alpha_i$라 쓰고 $h_0 = \sum_i t_ih_i \in \mathfrak{g}$라 하자. $h_0u_j = 0_V$이고
$$
h_0v_\alpha = \sum_{i=1}^{\ell} t_in(\alpha, \alpha_i)v_\alpha = \langle \alpha, t \rangle v_\alpha
$$
이다. $t$를 고른 방법에 의해 수 $\langle \alpha, t \rangle$($\alpha \in \Phi$)는 서로 다르고 $0$이 아니다. 따라서 $h_0$은 대각화 가능이고, 고유공간은 $\operatorname{span}_{\mathbb{C}}(v_\alpha)$($\alpha \in \Phi$)와 $V_0 = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_\ell)$이다. $U$는 $h_0$-불변이므로 이 고유공간들과의 교집합의 내부 직합이다([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (3)의 (ii)). 그러므로 $v_\alpha \in U$인 $\alpha \in \Phi$가 있거나 $U \subseteq V_0$이다.

$U \subseteq V_0$이라 하고 $u = \sum_i x_iu_i \in U$, $u \ne 0_V$라 하자. 모든 $j$에서 $e_ju = \bigl(\sum_i x_i|c_{ij}|\bigr)v_{\alpha_j} \in U \subseteq V_0$이므로 $\sum_i x_i|c_{ij}| = 0$이다. (나)에 의해 $y_i = x_i\varepsilon_i$로 두면 모든 $j$에서 $\varepsilon_j\sum_i y_ic_{ij} = 0$이고, $C$는 가역이므로 모든 $y_i$가, 따라서 모든 $x_i$가 $0$이다. $u \ne 0_V$와 어긋난다.

따라서 $v_\alpha \in U$인 $\alpha \in \Phi$가 있다. *어떤 $u_i$가 $U$에 든다.* $\alpha \in \Phi^+$이면 단순근의 (5)에 의해 $\alpha = \alpha_{i_1} + \cdots + \alpha_{i_k}$이고 앞에서부터의 부분합이 모두 근인 열이 있다. 근의 자리를 옮길 때 붙는 수는 $1$ 이상이므로, $v_\alpha$에 $f_{i_k}, \dots, f_{i_2}$를 차례로 쓰면 $v_{\alpha_{i_1}}$의 $0$이 아닌 배수를 얻는다. $f_{i_1}v_{\alpha_{i_1}} = u_{i_1}$이므로 $u_{i_1} \in U$이다. $\alpha \in \Phi^-$이면 $-\alpha$의 열을 잡고 $e_{i_k}, \dots, e_{i_2}, e_{i_1}$을 차례로 쓴다. *모든 $u_j$가 $U$에 든다.* $u_i \in U$이고 $c_{ij} \ne 0$이면 $e_ju_i = |c_{ij}|v_{\alpha_j}$이고 $f_jv_{\alpha_j} = u_j$이므로 $u_j \in U$이다. $\Phi$는 기약이므로 딘킨 도형은 연결되어 있고(카르탕의 (6)), 변을 따라가면 모든 $u_j$가 $U$에 든다. *모든 $v_\beta$가 $U$에 든다.* $e_iu_i = 2v_{\alpha_i}$, $f_iu_i = 2v_{-\alpha_i}$이므로 모든 $v_{\alpha_i}$, $v_{-\alpha_i}$가 $U$에 든다. $\beta \in \Phi^+$이면 단순근의 (5)의 열을 따라 $v_{\alpha_{i_1}}$에 $e_{i_2}, \dots, e_{i_k}$를 차례로 써서 $v_\beta$의, $v_{-\alpha_{i_1}}$에 $f_{i_2}, \dots, f_{i_k}$를 차례로 써서 $v_{-\beta}$의 $0$이 아닌 배수를 얻는다. 따라서 $U = V$이다.

$V \ne \{0_V\}$이고 $\mathfrak{g}$는 $V$에 기약으로 작용하며 모든 원소의 대각합이 $0$이므로, [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (3)에 의해 $\mathfrak{g}$는 반단순이다. $L(V, V)$가 유한차원이므로 $\mathfrak{g}$도 유한차원이다.

**2의 증명.** $h_1, \dots, h_\ell$은 $\mathfrak{t}$의 기저이므로 $\dot{v}$는 정확히 하나 있고, $v$를 $\dot{v}$로 보내는 함수는 실선형사상이다. (가)에 의해 $v \ne 0_E$이면 $\dot{v} \ne 0$이다. $\dot{\alpha}_j(h_i) = c_{ij}$이다.

*삼각분해.* $e_1, \dots, e_\ell$이 생성하는 부분 리 대수를 $\mathfrak{n}^+$, $f_1, \dots, f_\ell$이 생성하는 부분 리 대수를 $\mathfrak{n}^-$라 하자. 행렬의 (3)과 야코비 항등식에 의해, $w$가 $e_{j_1}, \dots, e_{j_k}$($k \ge 1$)의 되풀이한 괄호이고 $\gamma = \alpha_{j_1} + \cdots + \alpha_{j_k}$이면 모든 $h \in \mathfrak{t}$에서
$$
[h, w] = \dot{\gamma}(h)w \qquad (\text{다})
$$
이다. $k$에 대한 귀납이고, $w = [e_{j_1}, w_1]$이면 $[h, w] = [[h, e_{j_1}], w_1] + [e_{j_1}, [h, w_1]]$이다. $f_{j_1}, \dots, f_{j_k}$의 되풀이한 괄호에서는 $\dot{\gamma}$를 $-\dot{\gamma}$로 바꾼 식이 성립한다. $W = \mathfrak{n}^- + \mathfrak{t} + \mathfrak{n}^+$라 하자. 모든 $i$에서 $e_i$와 $W$의 원소의 괄호가 $W$에 든다는 것을 보인다. $[e_i, \mathfrak{n}^+] \subseteq \mathfrak{n}^+$이고, $h \in \mathfrak{t}$이면 $[e_i, h] = -\dot{\alpha}_i(h)e_i \in \mathfrak{n}^+$이다. $w$가 $f_{j_1}, \dots, f_{j_k}$의 되풀이한 괄호이면 $[e_i, w] \in \mathfrak{n}^- + \mathfrak{t}$이다. $k = 1$이면 $[e_i, f_{j_1}]$은 $h_i$이거나 $o$이다. $k \ge 2$이고 $w = [f_{j_1}, w_1]$이면
$$
\begin{aligned}
[e_i, w] &= [[e_i, f_{j_1}], w_1] \\
&\quad + [f_{j_1}, [e_i, w_1]]
\end{aligned}
$$
이다. 첫째 항은 $w_1$의 스칼라배이고, 귀납 가정에 의해 $[e_i, w_1] \in \mathfrak{n}^- + \mathfrak{t}$이며 $[f_{j_1}, \mathfrak{t}] \subseteq \operatorname{span}_{\mathbb{C}}(f_{j_1})$이므로 둘째 항은 $\mathfrak{n}^-$에 든다. 생성의 (5)의 (ii)에 의해 $\mathfrak{n}^-$는 이런 $w$로 생성되므로 $e_i$에 대한 주장이 성립한다. $f_i$도 같은 방법으로 $W$를 $W$로 보낸다. 생성의 (5)의 (iv)에 의해 $W$는 $\mathfrak{g}$의 아이디얼이고, 따라서 부분 리 대수이다. $W$는 모든 $e_i$, $f_i$를 원소로 가지므로
$$
\mathfrak{g} = \mathfrak{n}^- + \mathfrak{t} + \mathfrak{n}^+
$$
이다.

*극대 토랄 부분대수와 근.* $\mathfrak{t}$는 가환이다(행렬의 (3)). $\mathfrak{g}$는 유한차원이므로 $\mathfrak{n}^+$와 $\mathfrak{n}^-$는 각각 $o$가 아닌 유한 개의 되풀이한 괄호로 생성된다. 그 하나하나는 (다)를 만족하고, $\gamma$는 한 개 이상의 단순근의 합이라 $0_E$가 아니므로 $\dot{\gamma} \ne 0$이다. 성분의 (2)에 의해 $\mathfrak{t}$는 $\mathfrak{g}$의 극대 토랄 부분대수이고, 근은 모두 단순근 몇 개의 합 $\gamma$에 대한 $\dot{\gamma}$이거나 $-\dot{\gamma}$이다. 근의 집합을 $\dot{\Phi}$라 하자.

*밑과 카르탕 행렬.* $e_iu_i = 2v_{\alpha_i}$, $f_iu_i = 2v_{-\alpha_i}$이므로 $e_i$, $f_i$는 $o$가 아니고, $\mathfrak{t}$의 작용으로 각각 $\dot{\alpha}_i$와 $-\dot{\alpha}_i$배가 되므로 $\dot{\alpha}_i \in \dot{\Phi}$이다. $h_i = [e_i, f_i]$이고 $\dot{\alpha}_i(h_i) = c_{ii} = 2$이므로, [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (iii)에 의해 $h_{\dot{\alpha}_i} = h_i$이다. $\dot{\alpha}_1, \dots, \dot{\alpha}_\ell$은 실수 위에서 일차독립이다. $v = \sum_j x_j\alpha_j$($x_j \in \mathbb{R}$)에서 $\dot{v} = 0$이면 (가)에 의해 $v = 0_E$이기 때문이다. $\dot{\Phi}$의 원소는 모두 $\dot{\alpha}_1, \dots, \dot{\alpha}_\ell$의 정수 계수 일차결합이고 계수는 모두 $0$ 이상이거나 모두 $0$ 이하이다. 따라서 $\dot{\alpha}_1, \dots, \dot{\alpha}_\ell$은 $\dot{\Phi}$의 번호 붙인 밑이다. 그 카르탕 행렬의 $(i, j)$ 성분은 $\dot{\alpha}_j(h_{\dot{\alpha}_i}) = \dot{\alpha}_j(h_i) = c_{ij}$이다([[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (5)의 (iii)). $e_i$, $f_i$가 단순근 벡터 생성원이라는 것은 $[e_i, f_i] = h_{\dot{\alpha}_i}$라는 것이다.

*동형사상.* [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (1)에 의해 모든 $i$에서 $\alpha_i$를 $\dot{\alpha}_i$로 보내는 실선형사상은 $\Phi$에서 $\dot{\Phi}$로의 근계의 동형사상이다. $v$를 $\dot{v}$로 보내는 함수가 바로 그 사상이다. 특히 $\dot{\Phi} = \{\dot{\alpha} : \alpha \in \Phi\}$이다.

**3의 증명.** $\dot{\Phi}$는 기약 근계 $\Phi$와 동형이므로 기약이고([[irreducible-root-system|기약 근계와 가장 높은 근]]의 (6)), 성분의 (4)에 의해 $\mathfrak{g}$는 단순이다. $|\dot{\Phi}| = |\Phi|$이고 $\dim_{\mathbb{C}} \mathfrak{t} = \ell$이므로 [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (3)에 의해 $\dim_{\mathbb{C}} \mathfrak{g} = \ell + |\Phi|$이다.

**4의 증명.** $\Psi$의 기약 성분을 $\Psi_1, \dots, \Psi_r$($r \ge 0$), $E_k = \operatorname{span} \Psi_k$라 하자. $k$마다 (1)–(3)에 의해 단순 리 대수 $\mathfrak{g}_k$와 그 극대 토랄 부분대수 $\mathfrak{t}_k$가 있어 그 근계 $\Psi'_k$가 $\Psi_k$와 동형이다. $L = \mathfrak{g}_1 \oplus \cdots \oplus \mathfrak{g}_r$를 [[direct-sum-of-lie-algebras|리 대수의 직합]]이라 하고 $\mathfrak{t}_L$을 모든 성분이 $\mathfrak{t}_k$에 드는 원소 전체라 하자. $r = 0$이면 $L$은 원소가 하나인 리 대수이고 근계는 $\emptyset$이다. $L$은 단순 아이디얼들의 직합이므로 반단순이다([[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (5)).

$\mathfrak{t}_k$는 가환이므로 $\mathfrak{t}_L$은 가환인 부분 리 대수이다. $\mathfrak{g}_k$의 근 $\beta$마다 근 공간의 $0$이 아닌 원소를 하나 잡아 $L$의 $k$째 자리에 넣고, $\mathfrak{t}_L$ 위의 범함수로는 $k$째 성분에 $\beta$를 쓴 것을 잡는다. 이들과 $\mathfrak{t}_L$은 성분의 (2)의 조건을 만족하므로 $\mathfrak{t}_L$은 $L$의 극대 토랄 부분대수이다. $\Psi_L$을 그 근계라 하자. $L$은 아이디얼 $\mathfrak{g}_k$($k$째 자리에 넣은 것)의 직합이고 $\mathfrak{t}_L \cap \mathfrak{g}_k = \mathfrak{t}_k$이므로, 성분의 (3)의 (iii)에 의해 $\Psi_L$에서 $\mathfrak{g}_k$에 놓인 근의 집합 $\Psi_{L,k}$는 $\Psi'_k$와, 따라서 $\Psi_k$와 동형이다. 성분의 (3)의 (ii)에 의해 $\Psi_L$은 서로 직교하는 $\Psi_{L,1}, \dots, \Psi_{L,r}$의 합집합이다. $E$는 서로 직교하는 $E_1, \dots, E_r$의 직합이고 $\Psi_L$이 놓인 공간도 그러하므로, $k$마다의 동형사상 $E_k \to \operatorname{span}_{\mathbb{R}} \Psi_{L,k}$를 이어 붙인 사상은 벡터공간의 동형사상이고 $\Psi$를 $\Psi_L$로 보낸다. 서로 다른 성분의 두 근 $\alpha$, $\beta$에서는 양쪽 모두 $n(\beta, \alpha) = 0$이므로 이것은 근계의 동형사상이다.

차원의 식은 (3)의 증명과 같다. 근계가 $\Psi$와 동형인 두 반단순 리 대수의 근계는 서로 동형이므로, [[isomorphism-theorem-for-semisimple-lie-algebras|반단순 리 대수의 동형 정리]]의 (2)에 의해 두 리 대수는 동형이다.
:::

## 예시와 반례

:::example[$\mathrm{A}_1$형에서 나오는 리 대수]
$\Phi = \{\alpha_1, -\alpha_1\}$이면 $V$는 $3$차원이고 $\mathfrak{g} = \operatorname{span}_{\mathbb{C}}(e_1, h_1, f_1)$입니다. $[h_1, e_1] = 2e_1$, $[h_1, f_1] = -2f_1$, $[e_1, f_1] = h_1$이므로 $\mathfrak{g}$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형이고, 차원은 $1 + 2 = 3$입니다.
:::

:::example[$\mathrm{G}_2$형의 단순 리 대수]
$\mathrm{G}_2$형 근계의 계수는 $2$이고 근은 $12$개입니다. 따라서 $14$차원 단순 리 대수가 있습니다. $V$도 $14$차원이므로 이 리 대수는 $14 \times 14$ 행렬 네 개 $e_1, e_2, f_1, f_2$로 생성되고, 행렬의 성분은 모두 $0$ 이상 $3$ 이하인 정수입니다. $c_{12} = -1$, $c_{21} = -3$이고
$$
\begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}
$$
의 행렬식은 $1$로, $C$의 행렬식과 같습니다.
:::

:::example[절댓값을 씌운 행렬과 두 색]
$\mathrm{A}_3$형에서 $\varepsilon_1 = 1$, $\varepsilon_2 = -1$, $\varepsilon_3 = 1$로 두면
$$
\begin{aligned}
&\begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix} \\
&\quad = S\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}S, \\
&S = \operatorname{diag}(1, -1, 1)
\end{aligned}
$$
입니다. 두 행렬의 행렬식은 모두 $4$입니다.
:::

:::counterexample[그래프에 길이 $3$인 사이클이 있으면 절댓값을 씌운 행렬은 다르게 움직인다]
$3 \times 3$ 행렬에서 대각성분을 $2$, 나머지 성분을 모두 $-1$로 두면 행렬식은 $0$입니다. 대각선 밖의 부호를 바꾸어 모두 $1$로 두면 행렬식은 $4$입니다. 세 꼭짓점이 서로 모두 이웃하면 두 색으로 칠할 수 없어 (나)의 부호를 정하지 못합니다. 이 행렬은 어느 근계의 카르탕 행렬도 아니므로 정리와 어긋나지는 않습니다.
:::

:::counterexample[기약이 아닌 근계에서는 $V$에 기약으로 작용하지 않는다]
$\mathrm{A}_1 \times \mathrm{A}_1$형 근계 $\{\alpha_1, -\alpha_1, \alpha_2, -\alpha_2\}$에서 같은 식으로 $V$와 $e_i$, $f_i$를 만들어 봅시다. $c_{12} = c_{21} = 0$이므로 $u_1, v_{\alpha_1}, v_{-\alpha_1}$이 생성하는 $3$차원 부분공간은 네 사상 모두로 닫혀 있습니다. 그래서 (4)에서는 기약 성분마다 따로 만든 뒤 직합을 만듭니다.
:::

## 확인 질문

:::check[$U$가 어떤 $v_\alpha$ 하나를 포함하면 곧바로 $U = V$라고 할 수 있는가? 기약이라는 가정은 어디에 쓰이는가?]
$v_\alpha$에서 내려오면 $u_i$ 하나를 얻습니다. 거기서 모든 $u_j$로 넘어갈 때 딘킨 도형이 연결되어 있다는 것, 곧 $\Phi$가 기약이라는 것을 씁니다. 그 뒤로는 모든 $v_\beta$에 닿습니다.
:::

:::check[계수가 $\ell$이고 근이 $m$개인 근계를 갖는 $\mathbb{C}$ 위의 반단순 리 대수의 차원은 얼마인가? 가장 작은 두 경우는 무엇인가?]
$\ell + m$입니다. $\Psi = \emptyset$이면 $0$이고 리 대수는 $\{0\}$입니다. 그다음은 $\mathrm{A}_1$형으로 $1 + 2 = 3$입니다.
:::
