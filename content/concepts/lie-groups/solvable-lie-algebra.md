---
title: 가해 리 대수
title_en: Solvable Lie Algebra
aliases: [리 대수의 도함수열, 가해 아이디얼, solvable Lie algebra, derived series of a Lie algebra]
kind: definition
field: lie-groups
msc: ["17B30"]
level: undergrad
summary: 리 대수 L 에서 자신과의 괄호를 되풀이해 얻는 아이디얼의 열을 도함수열이라 하고, 이 열이 {0} 에 이르는 리 대수를 가해라 정의한다. 부분 리 대수와 몫이 가해를 물려받는 것, 가해인 아이디얼과 가해인 몫을 붙이면 가해라는 것, 두 가해 아이디얼의 합이 가해라는 것, 가환인 몫의 열로 쓴 판정을 보인다.
requires: [field, span-and-independence-over-a-field, dimension-over-a-field, recursion-theorem, solvable-group, matrix-over-a-ring, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras, simple-lie-algebra, well-ordering-principle]
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.2 Solvable Lie algebras, Definition 15.8, Proposition 15.9, p.77, Proposition 15.10, Exercise 15.11, p.78; 15.1 의 Example 15.6, p.77; 15.3 의 Example 15.17, p.78"
    checked: original
    note: "출처 Definition 15.8 은 도함수열이 {0} 에 이르는 리 대수를 가해라 하고, Proposition 15.9 가 (7)의 (가)와 (나)의 동치를, Proposition 15.10 이 가해 리 대수의 부분 리 대수와 몫이 가해라는 것과, 아이디얼과 몫이 가해이면 전체가 가해라는 것을 적는다. Proposition 15.10 의 증명은 Exercise 15.11 로 맡겨져 있어 이 항목은 증명을 적었다. 반례 '첫 껍질이 벗겨져도 가해는 아닐 수 있다' 의 [L, L] 은 Example 15.6 의 n = 2 인 경우이고, 예 '두 겹으로는 모자란 경우' 의 리 대수는 Example 15.17 의 (i)의 n = 3 인 경우이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Definition 1.3.1, p.15, Example 1.3.2, p.16, Lemma 1.3.5, p.16–17, Corollary 1.3.6 의 증명, p.17–18, Lemma 1.3.9, p.18; 1.5 Lie's Theorem, Lemma 1.5.9 의 증명, p.33"
    checked: original
    note: "출처 Lemma 1.3.5 가 (3)과 (4)의 (i)을 증명한다. Corollary 1.3.6 의 증명이 (5)를 거치고, Lemma 1.3.9 가 아이디얼의 도함수열의 항이 전체의 아이디얼이라는 것((1)의 (iii))과 가해 아이디얼 안에서 가환 아이디얼을 찾는 것((6)의 (ii))을 다룬다. Example 1.3.2 의 (a)는 2차원 이하의 리 대수가 가해라는 (2)의 끝 문장이고, (b)의 n = 3 인 경우가 예 '두 겹으로는 모자란 경우' 의 리 대수이다. 반례 '가해인 부분 리 대수의 합은 가해가 아닐 수 있다' 의 M 은 Lemma 1.5.9 의 증명이 가해라고 적는 S 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 부분 리 대수, 아이디얼, 가환, 준동형, 동형, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다. 부분공간의 괄호 $[U, W]$와 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이고, 몫 리 대수 $L/I$와 표준 준동형 $\pi_I$는 [[quotient-lie-algebra|몫 리 대수]]의 것이다. $L$의 차원에는 가정을 두지 않는다. 아래에서 $j$, $k$, $l$은 $0$ 이상인 정수이다.

**도함수열.** $L$의 부분공간 $L^{(0)}, L^{(1)}, L^{(2)}, \dots$를
$$
L^{(0)} = L, \qquad L^{(k+1)} = [L^{(k)}, L^{(k)}]
$$
로 [[recursion-theorem|재귀적으로]] 정하고 이것을 $L$의 **도함수열**(derived series)이라 한다. $L^{(k)}$는 거듭제곱이 아니다. $M$이 $L$의 부분 리 대수이면 $M^{(k)}$는 리 대수 $M$의 도함수열의 항이다.

**가해.** $L$이 **가해 리 대수**(solvable Lie algebra)인 것은 정확히 $L^{(k)} = \{0_L\}$인 $k$가 있을 때이다. $L$의 부분 리 대수나 아이디얼이 가해라는 것은 그 자신이 리 대수로서 가해라는 뜻이다. [[solvable-group|가해군]]은 군에 대한 정의이고, 이것은 리 괄호로 정한 다른 정의이다.

다음이 성립한다.

1. (도함수열의 항)
   - (i) $L^{(k)}$는 $L$의 아이디얼이고 $L^{(k+1)} \subseteq L^{(k)}$이다.
   - (ii) $(L^{(j)})^{(k)} = L^{(j+k)}$이다.
   - (iii) $I$가 $L$의 아이디얼이면 모든 $k$에서 $I^{(k)}$는 $L$의 아이디얼이다.
   - (iv) $L^{(k+1)} = L^{(k)}$이면 $l \ge k$인 모든 $l$에서 $L^{(l)} = L^{(k)}$이다.
2. (작은 리 대수) $L$이 가환인 것은 정확히 $L^{(1)} = \{0_L\}$일 때이다. 따라서 가환 리 대수는 가해이고, 특히 $\{0_L\}$은 가해이다. $L$이 유한차원이고 $\dim_F L \le 2$이면 $L$은 가해이다.
3. (부분 리 대수, 상, 몫)
   - (i) $M$이 $L$의 부분 리 대수이면 $M^{(k)} \subseteq L^{(k)}$이다. 따라서 $L$이 가해이면 $M$도 가해이다.
   - (ii) $L'$이 $F$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수 준동형이면 $\varphi(L^{(k)}) = (\operatorname{Ran} \varphi)^{(k)}$이다. 따라서 $L$이 가해이면 $\operatorname{Ran} \varphi$도 가해이다. 특히 $L$이 가해이면 모든 몫 리 대수 $L/I$가 가해이고, 리 대수로서 동형인 두 리 대수는 한쪽이 가해이면 다른 쪽도 가해이다.
4. (아이디얼과 몫을 붙이기) $I$가 $L$의 아이디얼이라 하자.
   - (i) $L$이 가해인 것은 정확히 $I$와 $L/I$가 둘 다 가해일 때이다. 더 자세히, $(L/I)^{(j)}$가 영벡터만의 부분공간이고 $I^{(k)} = \{0_L\}$이면 $L^{(j+k)} = \{0_L\}$이다.
   - (ii) $L/I$가 가환이면, $L$이 가해인 것은 정확히 $I$가 가해일 때이다. 특히 $L$이 가해인 것은 정확히 $[L, L]$이 가해일 때이다.
   - (iii) $I \subseteq Z(L)$이면, $L$이 가해인 것은 정확히 $L/I$가 가해일 때이다. 특히 $L$이 가해인 것은 정확히 $\operatorname{Ran} \operatorname{ad}$가 가해일 때이다.
5. (가해 아이디얼의 합) $I$, $J$가 $L$의 가해 아이디얼이면 $I + J$도 $L$의 가해 아이디얼이다.
6. ($\{0_L\}$이 아닌 가해)
   - (i) $L$이 가해이고 $L \ne \{0_L\}$이면 $[L, L] \ne L$이다. 따라서 [[simple-lie-algebra|단순 리 대수]]는 가해가 아니다.
   - (ii) $I$가 $L$의 가해 아이디얼이고 $I \ne \{0_L\}$이면, $J \subseteq I$이고 $J \ne \{0_L\}$이며 가환인 $L$의 아이디얼 $J$가 있다. 이런 $J$를 $I^{(k)}$ 가운데에서 고를 수 있다.
7. (가환인 몫의 열) 다음 셋은 서로 동치이다.
   - (가) $L$은 가해이다.
   - (나) 정수 $m \ge 0$과 $L$의 아이디얼 $I_0, \dots, I_m$이 있어 $I_0 = L$, $I_m = \{0_L\}$이고, $0 \le k < m$인 모든 $k$에서 $I_{k+1} \subseteq I_k$이며 $I_k / I_{k+1}$이 가환이다.
   - (다) 정수 $m \ge 0$과 $L$의 부분 리 대수 $M_0, \dots, M_m$이 있어 $M_0 = L$, $M_m = \{0_L\}$이고, $0 \le k < m$인 모든 $k$에서 $M_{k+1}$이 리 대수 $M_k$의 아이디얼이며 $M_k / M_{k+1}$이 가환이다.
:::

:::english
Let $F$ be a field and $L$ a Lie algebra over $F$. Lie subalgebras, ideals, abelian, homomorphisms, isomorphic and the adjoint representation $\operatorname{ad}$ are those of that entry. The bracket $[U, W]$ of subspaces and the center $Z(L)$ are those of the entry on operations on ideals, centralizers and normalizers, and the quotient Lie algebra $L/I$ and the canonical homomorphism $\pi_I$ are those of the entry on quotient Lie algebras. No assumption is made on the dimension of $L$. Below, $j$, $k$, $l$ are integers $\ge 0$.

**Derived series.** Define subspaces $L^{(0)}, L^{(1)}, L^{(2)}, \dots$ of $L$ recursively by
$$
L^{(0)} = L, \qquad L^{(k+1)} = [L^{(k)}, L^{(k)}]
$$
and call this the **derived series** of $L$. $L^{(k)}$ is not a power. If $M$ is a Lie subalgebra of $L$, $M^{(k)}$ is the term of the derived series of the Lie algebra $M$.

**Solvable.** $L$ is a **solvable Lie algebra** exactly when there is $k$ with $L^{(k)} = \{0_L\}$. That a Lie subalgebra or an ideal of $L$ is solvable means that it is solvable as a Lie algebra itself. A solvable group is a definition for groups; this is a different definition, made with the Lie bracket.

The following hold.

1. (The terms of the derived series)
   - (i) $L^{(k)}$ is an ideal of $L$ and $L^{(k+1)} \subseteq L^{(k)}$.
   - (ii) $(L^{(j)})^{(k)} = L^{(j+k)}$.
   - (iii) If $I$ is an ideal of $L$, then $I^{(k)}$ is an ideal of $L$ for every $k$.
   - (iv) If $L^{(k+1)} = L^{(k)}$, then $L^{(l)} = L^{(k)}$ for every $l \ge k$.
2. (Small Lie algebras) $L$ is abelian exactly when $L^{(1)} = \{0_L\}$. Hence an abelian Lie algebra is solvable, and in particular $\{0_L\}$ is solvable. If $L$ is finite-dimensional and $\dim_F L \le 2$, then $L$ is solvable.
3. (Subalgebras, images, quotients)
   - (i) If $M$ is a Lie subalgebra of $L$, then $M^{(k)} \subseteq L^{(k)}$. Hence if $L$ is solvable, so is $M$.
   - (ii) If $L'$ is a Lie algebra over $F$ and $\varphi : L \to L'$ is a Lie algebra homomorphism, then $\varphi(L^{(k)}) = (\operatorname{Ran} \varphi)^{(k)}$. Hence if $L$ is solvable, so is $\operatorname{Ran} \varphi$. In particular, if $L$ is solvable then every quotient Lie algebra $L/I$ is solvable, and of two Lie algebras isomorphic as Lie algebras, if one is solvable so is the other.
4. (Gluing an ideal and a quotient) Let $I$ be an ideal of $L$.
   - (i) $L$ is solvable exactly when $I$ and $L/I$ are both solvable. More precisely, if $(L/I)^{(j)}$ is the subspace consisting of the zero vector only and $I^{(k)} = \{0_L\}$, then $L^{(j+k)} = \{0_L\}$.
   - (ii) If $L/I$ is abelian, then $L$ is solvable exactly when $I$ is solvable. In particular, $L$ is solvable exactly when $[L, L]$ is solvable.
   - (iii) If $I \subseteq Z(L)$, then $L$ is solvable exactly when $L/I$ is solvable. In particular, $L$ is solvable exactly when $\operatorname{Ran} \operatorname{ad}$ is solvable.
5. (Sum of solvable ideals) If $I$, $J$ are solvable ideals of $L$, then $I + J$ is also a solvable ideal of $L$.
6. (Solvable and not $\{0_L\}$)
   - (i) If $L$ is solvable and $L \ne \{0_L\}$, then $[L, L] \ne L$. Hence a simple Lie algebra is not solvable.
   - (ii) If $I$ is a solvable ideal of $L$ and $I \ne \{0_L\}$, there is an abelian ideal $J$ of $L$ with $J \subseteq I$ and $J \ne \{0_L\}$. Such a $J$ can be chosen among the $I^{(k)}$.
7. (Series with abelian quotients) The following three are equivalent.
   - (a) $L$ is solvable.
   - (b) There are an integer $m \ge 0$ and ideals $I_0, \dots, I_m$ of $L$ with $I_0 = L$, $I_m = \{0_L\}$ such that for every $k$ with $0 \le k < m$, $I_{k+1} \subseteq I_k$ and $I_k / I_{k+1}$ is abelian.
   - (c) There are an integer $m \ge 0$ and Lie subalgebras $M_0, \dots, M_m$ of $L$ with $M_0 = L$, $M_m = \{0_L\}$ such that for every $k$ with $0 \le k < m$, $M_{k+1}$ is an ideal of the Lie algebra $M_k$ and $M_k / M_{k+1}$ is abelian.
:::

## 직관

$[L, L]$은 $L$이 가환에서 얼마나 벗어났는지를 담은 아이디얼입니다. 이것으로 나누면 몫은 가환이 됩니다. 그러면 남은 $[L, L]$에 대해서도 같은 일을 합니다. 가환인 겉껍질을 한 겹씩 벗겨 나가서 언젠가 아무것도 남지 않으면 그 리 대수가 가해입니다. 양파 껍질을 벗기는 일과 비슷합니다.

껍질을 벗기는 일이 끝나지 않을 수도 있습니다. $[L, L] = L$이면 벗겨지는 것이 없습니다. (1)의 (iv)가 말하듯이 한 번 멈추면 그 뒤로는 영영 움직이지 않습니다. 단순 리 대수가 그런 경우입니다.

(4)가 가장 자주 쓰입니다. 큰 리 대수가 가해인지 알려면 아이디얼 하나를 골라 그 아이디얼과 몫만 보면 됩니다. 증명도 껍질의 비유 그대로입니다. 먼저 몫의 껍질을 모두 벗기면 남은 것이 $I$ 안에 들어오고, 이어서 $I$의 껍질을 벗기면 됩니다.

(5)는 (4)를 두 번 쓴 결과입니다. $I + J$를 $I$로 나눈 몫은 $J$의 몫이기도 해서 가해입니다. 이 한 줄 덕분에 유한차원 리 대수에는 가장 큰 가해 아이디얼이 있게 됩니다.

군에도 가해군이라는 말이 있고, 그쪽도 가환인 몫으로 이루어진 열과 관계가 있습니다. (7)이 그 모양에 맞춘 판정입니다.

## 성질의 증명

:::proof
**쓰는 사실.** "LA의 (n)"은 [[lie-algebra|리 대수]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "몫의 (n)"은 [[quotient-lie-algebra|몫 리 대수]], "정리의 (n)"은 [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (n)이다. 부분 리 대수 $M$의 부분공간 $U$, $W$의 괄호 $[U, W]$는 $M$에서 만들어도 $L$에서 만들어도 같은 집합이다. 원소의 괄호가 같기 때문이다.

**1의 증명.** (i)과 (iii)을 함께 보인다. $I$가 $L$의 아이디얼이라 하자. $I^{(0)} = I$는 $L$의 아이디얼이다. $I^{(k)}$가 $L$의 아이디얼이면 괄호의 (2)의 (v)에 의해 $I^{(k+1)} = [I^{(k)}, I^{(k)}]$도 $L$의 아이디얼이고 $I^{(k)}$에 포함된다. 귀납법으로 (iii)이 성립하고, $I = L$로 두면 (i)이다.

(ii) $j$를 고정하고 $k$에 관한 귀납법을 쓴다. $k = 0$이면 두 쪽이 $L^{(j)}$이다. $(L^{(j)})^{(k)} = L^{(j+k)}$이면 두 쪽을 자신과 괄호로 묶어 $(L^{(j)})^{(k+1)} = L^{(j+k+1)}$이다.

(iv) $l = k$이면 자명하다. $l \ge k$이고 $L^{(l)} = L^{(k)}$이면 $L^{(l+1)} = [L^{(k)}, L^{(k)}] = L^{(k+1)} = L^{(k)}$이다.

**2의 증명.** 첫 문장은 괄호의 (2)의 (vi)이다. $\dim_F L \le 2$라 하자. $L$이 가환이면 가해이다. 가환이 아니면 [[simple-lie-algebra|단순 리 대수]]의 (4)의 (i), (ii)에 의해 $\dim_F L = 2$이고 $L^{(1)} = \operatorname{span}_F(y)$인 $y \in L$이 있다. 한 원소로 생성되는 리 대수는 가환이므로(LA의 (3)) $L^{(2)} = \{0_L\}$이다.

**3의 증명.** (i) $M^{(0)} = M \subseteq L^{(0)}$이고, $M^{(k)} \subseteq L^{(k)}$이면 괄호의 (2)의 (ii)에 의해 $M^{(k+1)} \subseteq L^{(k+1)}$이다.

(ii) $\operatorname{Ran} \varphi$는 $L'$의 부분 리 대수이다(LA의 (7)의 (ii)). $k = 0$이면 두 쪽이 $\operatorname{Ran} \varphi$이다. $\varphi(L^{(k)}) = (\operatorname{Ran} \varphi)^{(k)}$이면 정리의 (5)의 (i)에 의해
$$
\begin{aligned}
\varphi(L^{(k+1)}) &= [\varphi(L^{(k)}), \varphi(L^{(k)})] \\
&= (\operatorname{Ran} \varphi)^{(k+1)}
\end{aligned}
$$
이다. 몫에 관한 말은 전사 준동형 $\pi_I$에, 동형에 관한 말은 동형사상과 그 역함수에 이것을 쓴 것이다.

**4의 증명.** (i) $L$이 가해이면 (3)에 의해 $I$와 $L/I$도 가해이다. 거꾸로 $(L/I)^{(j)}$가 영벡터만의 부분공간이고 $I^{(k)} = \{0_L\}$이라 하자. (3)의 (ii)에 의해 $\pi_I(L^{(j)}) = (L/I)^{(j)}$이므로 $L^{(j)} \subseteq \operatorname{Ker} \pi_I = I$이다. $L^{(j)}$는 리 대수 $I$의 부분 리 대수이므로 (1)의 (ii)와 (3)의 (i)에 의해
$$
L^{(j+k)} = (L^{(j)})^{(k)} \subseteq I^{(k)} = \{0_L\}
$$
이다.

(ii) 가환인 $L/I$는 (2)에 의해 가해이므로 (i)에서 나온다. $L/[L, L]$은 가환이다(몫의 (4)의 (ii)).

(iii) $I \subseteq Z(L)$이면 $I$의 두 원소의 괄호는 $0_L$이므로 $I$는 가환이고 가해이다. 다시 (i)을 쓴다. $I = Z(L)$로 두고 $L/Z(L)$과 $\operatorname{Ran} \operatorname{ad}$가 리 대수로서 동형이라는 것(정리의 (6))과 (3)의 (ii)를 쓰면 마지막 문장이 나온다.

**5의 증명.** $I + J$는 $L$의 아이디얼이다(괄호의 (1)의 (i)). $I$는 리 대수 $I + J$의 아이디얼이고 가해이다. 정리의 (3)을 부분 리 대수 $J$와 아이디얼 $I$에 쓰면 $(I + J)/I$는 $J/(J \cap I)$와 리 대수로서 동형이고, 이것은 가해 리 대수 $J$의 몫이므로 (3)의 (ii)에 의해 가해이다. (4)의 (i)에 의해 $I + J$는 가해이다.

**6의 증명.** (i) $[L, L] = L$, 곧 $L^{(1)} = L^{(0)}$이면 (1)의 (iv)에 의해 모든 $l$에서 $L^{(l)} = L \ne \{0_L\}$이므로 $L$은 가해가 아니다. 단순 리 대수는 $\{0_L\}$이 아니고 $[L, L] = L$이다([[simple-lie-algebra|단순 리 대수]]의 (1)).

(ii) $I^{(k)} = \{0_L\}$인 $k \ge 0$ 가운데 가장 작은 것([[well-ordering-principle|정렬 원리]]의 (3))을 $r$라 하자. $I^{(0)} = I \ne \{0_L\}$이므로 $r \ge 1$이다. $J = I^{(r-1)}$로 두면 $J \ne \{0_L\}$이고, (1)의 (iii)에 의해 $J$는 $L$의 아이디얼이며 $J \subseteq I$이다. $[J, J] = I^{(r)} = \{0_L\}$이므로 $J$는 가환이다.

**7의 증명.** (가)이면 (나)이다: $L^{(m)} = \{0_L\}$이라 하고 $I_k = L^{(k)}$로 둔다. (1)의 (i)에 의해 $L$의 아이디얼이 줄어드는 열이고, $[I_k, I_k] = I_{k+1}$이므로 몫의 (4)의 (ii)에 의해 $I_k/I_{k+1}$은 가환이다. (나)이면 (다)이다: $M_k = I_k$로 두면 된다. (다)이면 (가)이다: 모든 $k \le m$에서 $L^{(k)} \subseteq M_k$임을 귀납법으로 보인다. $k = 0$이면 같다. $L^{(k)} \subseteq M_k$이고 $k < m$이면
$$
L^{(k+1)} \subseteq [M_k, M_k] \subseteq M_{k+1}
$$
이다. 뒤의 포함은 $M_k/M_{k+1}$이 가환이라는 것이다(몫의 (4)의 (ii)). $k = m$에서 $L^{(m)} \subseteq \{0_L\}$이다.
:::

## 예시와 반례

:::example[첫째 줄만 쓰는 행렬]
$E_{i,j}$는 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $3 \times 3$ [[matrix-over-a-ring|행렬]]입니다. $u = E_{1,1}$, $v = E_{1,2}$, $w = E_{1,3}$이라 하면 $[u, v] = v$, $[u, w] = w$, $[v, w] = O$이므로 $L = \operatorname{span}_F(u, v, w)$는 $\mathfrak{gl}_3(F)$의 부분 리 대수입니다. $L^{(1)} = \operatorname{span}_F(v, w)$이고 $L^{(2)} = \{O\}$이므로 $L$은 가해입니다. $L \supseteq \operatorname{span}_F(v, w) \supseteq \{O\}$가 (7)의 (나)의 열입니다.
:::

:::example[두 겹으로는 모자란 경우]
$E_{i,j}$는 $(i, j)$ 성분만 $1$인 $3 \times 3$ 행렬이고 $L$은 $3 \times 3$ 위삼각행렬 전체라 합시다. $[E_{1,1}, E_{1,2}] = E_{1,2}$, $[E_{2,2}, E_{2,3}] = E_{2,3}$, $[E_{1,1}, E_{1,3}] = E_{1,3}$이고 위삼각행렬의 괄호는 대각성분이 모두 $0$이므로 $L^{(1)} = \operatorname{span}_F(E_{1,2}, E_{2,3}, E_{1,3})$입니다. 이 셋 사이에서 $O$가 아닌 괄호는 (부호를 빼면) $[E_{1,2}, E_{2,3}] = E_{1,3}$뿐이므로 $L^{(2)} = \operatorname{span}_F(E_{1,3})$이고 $L^{(3)} = \{O\}$입니다. 한 겹씩 벗겨 세 번 만에 끝납니다.
:::

:::counterexample[가해인 부분 리 대수의 합은 가해가 아닐 수 있다]
(5)에서 $I$, $J$가 아이디얼이라는 가정을 부분 리 대수로 낮출 수 없습니다. $\mathfrak{sl}_2(\mathbb{C})$의 기저 $H, X, Y$([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6))에서 $M = \operatorname{span}_{\mathbb{C}}(H, X)$와 $M' = \operatorname{span}_{\mathbb{C}}(Y)$는 차원이 $2$ 이하인 부분 리 대수이므로 가해입니다. 그러나 $M + M' = \mathfrak{sl}_2(\mathbb{C})$는 단순이므로 (6)의 (i)에 의해 가해가 아닙니다.
:::

:::counterexample[첫 껍질이 벗겨져도 가해는 아닐 수 있다]
$[L, L] \ne L$이라는 것만으로 $L$이 가해라고 할 수 없습니다. $L = \mathfrak{gl}_2(\mathbb{C})$에서 모든 $[A, B]$의 대각합은 $0$이므로 $[L, L] \subseteq \mathfrak{sl}_2(\mathbb{C})$이고, $\mathfrak{sl}_2(\mathbb{C})$는 단순이라 $\mathfrak{sl}_2(\mathbb{C}) = [\mathfrak{sl}_2(\mathbb{C}), \mathfrak{sl}_2(\mathbb{C})] \subseteq [L, L]$입니다. 그래서 $L^{(1)} = \mathfrak{sl}_2(\mathbb{C}) \ne L$이지만 그 뒤로는 $L^{(k)} = \mathfrak{sl}_2(\mathbb{C})$에서 멈춥니다.
:::

## 확인 질문

:::check[$L$이 가해이고 $\varphi : L \to \mathfrak{sl}_2(\mathbb{C})$가 리 대수 준동형이면 $\varphi$가 전사일 수 있는가?]
없습니다. (3)의 (ii)에 의해 상은 가해이지만 $\mathfrak{sl}_2(\mathbb{C})$는 단순이므로 가해가 아닙니다.
:::

:::check[$L$의 아이디얼 $I$, $J$에 대하여 $L/I$와 $L/J$가 가해이면 $L/(I \cap J)$도 가해인가?]
그렇습니다. $(L/I)^{(j)}$와 $(L/J)^{(k)}$가 영벡터만의 부분공간이고 $m$이 $j$, $k$ 가운데 작지 않은 쪽이면, (4)의 증명에서처럼 $L^{(m)} \subseteq I$이고 $L^{(m)} \subseteq J$입니다. 그러면 $L^{(m)} \subseteq I \cap J$이므로 (3)의 (ii)에 의해 $L/(I \cap J)$의 도함수열의 $m$번째 항은 영벡터만의 부분공간입니다.
:::
