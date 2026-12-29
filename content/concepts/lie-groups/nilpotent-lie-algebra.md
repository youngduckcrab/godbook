---
title: 멱영 리 대수
title_en: Nilpotent Lie Algebra
aliases: [리 대수의 내림 중심열, 리 대수의 하강 중심열, nilpotent Lie algebra, lower central series of a Lie algebra]
kind: definition
field: lie-groups
msc: ["17B30"]
level: undergrad
summary: 리 대수 L 전체와의 괄호를 되풀이해 얻는 아이디얼의 열을 내림 중심열이라 하고, 이 열이 {0} 에 이르는 리 대수를 멱영이라 정의한다. 멱영이면 가해라는 것, 중심에 든 아이디얼로 나눈 몫이 멱영이면 멱영이라는 것, 멱영 리 대수의 {0} 아닌 아이디얼이 중심과 {0} 아닌 원소를 공유하는 것, 딸림 표현의 합성으로 쓴 판정을 보인다.
requires: [field, span-and-independence-over-a-field, dimension-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, recursion-theorem, well-ordering-principle, matrix-over-a-ring, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras, simple-lie-algebra, solvable-lie-algebra]
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.3 Nilpotent Lie algebras, Definition 15.12, Proposition 15.13, Remark 15.14, Proposition 15.15, Exercise 15.16, p.78"
    checked: original
    note: "출처 Definition 15.12 는 전체와의 괄호를 되풀이한 열이 {0} 에 이르는 리 대수를 멱영이라 하고, Proposition 15.13 이 (7)의 동치를, Remark 15.14 가 멱영이면 가해라는 것을, Proposition 15.15 가 멱영 리 대수의 부분 리 대수와 몫이 멱영이라는 것을 적는다. Proposition 15.15 의 증명은 Exercise 15.16 으로 맡겨져 있어 이 항목은 증명을 적었다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Exercise 1.2.4, p.9, Exercise 1.2.12 의 (a), p.13; 1.3 Solvable and semisimple Lie algebras, Exercise 1.3.4, p.16"
    checked: original
    note: "출처 Exercise 1.3.4 는 하이젠베르크 리 대수를 정의하고, 3차원인 경우를 순위삼각인 3 × 3 행렬 전체로 확인하게 한다. 예시 '하이젠베르크 리 대수' 와 같은 대상이다. 예시 '표수 2에서 달라지는 sl₂' 는 표수가 2 이면 어떻게 되는지를 묻는 Exercise 1.2.12 의 (a)와 같은 대상이고, 반례 '아이디얼과 몫이 멱영이어도 전체는 아닐 수 있다' 의 리 대수는 Exercise 1.2.4 에 있다."
  - ref: hall-groups-and-representations
    loc: "Chapter 4 The Baker-Campbell-Hausdorff Formula, 5. Exercises, 연습문제 1, p.65–66"
    checked: original
    note: "출처의 연습문제 1 은 하이젠베르크 군의 리 대수의 중심을 구하고 모든 괄호가 중심에 든다는 것을 보이게 한다. 예시 '하이젠베르크 리 대수' 와 같은 대상이고 같은 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $L$이 $F$ 위의 [[lie-algebra|리 대수]]라 하자. 부분 리 대수, 아이디얼, 가환, 준동형, 동형, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다. 부분공간의 괄호 $[U, W]$와 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이고, 몫 리 대수 $L/I$는 [[quotient-lie-algebra|몫 리 대수]]의 것이며, 도함수열 $L^{(k)}$와 가해는 [[solvable-lie-algebra|가해 리 대수]]의 것이다. $L(L, L)$과 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 거듭제곱 $T^k$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다. $L$의 차원에는 가정을 두지 않는다. 아래에서 $j$, $k$, $l$은 자연수, 곧 $1$ 이상의 정수이다.

**내림 중심열.** $L$의 부분공간 $L^{[1]}, L^{[2]}, L^{[3]}, \dots$를
$$
L^{[1]} = L, \qquad L^{[k+1]} = [L, L^{[k]}]
$$
로 [[recursion-theorem|재귀적으로]] 정하고 이것을 $L$의 **내림 중심열**(lower central series)이라 한다. $L^{[k]}$는 거듭제곱이 아니다. $M$이 $L$의 부분 리 대수이면 $M^{[k]}$는 리 대수 $M$의 내림 중심열의 항이다.

**멱영.** $L$이 **멱영 리 대수**(nilpotent Lie algebra)인 것은 정확히 $L^{[k]} = \{0_L\}$인 $k$가 있을 때이다. $L$의 부분 리 대수나 아이디얼이 멱영이라는 것은 그 자신이 리 대수로서 멱영이라는 뜻이다. 몇 제곱하면 $0$이 되는 선형사상이나 행렬을 멱영이라 하는 것과도, 군의 멱영과도 다른 정의이다. 원소가 모두 멱영행렬이라는 말이 아니다.

다음이 성립한다.

1. (내림 중심열의 항)
   - (i) $L^{[k]}$는 $L$의 아이디얼이고 $L^{[k+1]} \subseteq L^{[k]}$이다.
   - (ii) $L^{[k+1]} = L^{[k]}$이면 $l \ge k$인 모든 $l$에서 $L^{[l]} = L^{[k]}$이다.
   - (iii) $[L^{[j]}, L^{[k]}] \subseteq L^{[j+k]}$이다.
   - (iv) $0$ 이상인 모든 정수 $m$에서 $L^{(m)} \subseteq L^{[m+1]}$이다. 따라서 멱영 리 대수는 가해이다.
2. (작은 리 대수) $L$이 가환인 것은 정확히 $L^{[2]} = \{0_L\}$일 때이다. 따라서 가환 리 대수는 멱영이고, 특히 $\{0_L\}$은 멱영이다. $L$이 가환이 아니고 $\dim_F L = 2$이면, $k \ge 2$인 모든 $k$에서 $L^{[k]} = [L, L]$은 $1$차원이고 $L$은 멱영이 아니다.
3. (부분 리 대수, 상, 몫)
   - (i) $M$이 $L$의 부분 리 대수이면 $M^{[k]} \subseteq L^{[k]}$이다. 따라서 $L$이 멱영이면 $M$도 멱영이다.
   - (ii) $L'$이 $F$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수 준동형이면 $\varphi(L^{[k]}) = (\operatorname{Ran} \varphi)^{[k]}$이다. 따라서 $L$이 멱영이면 $\operatorname{Ran} \varphi$도 멱영이다. 특히 $L$이 멱영이면 모든 몫 리 대수 $L/I$가 멱영이고, 리 대수로서 동형인 두 리 대수는 한쪽이 멱영이면 다른 쪽도 멱영이다.
4. (중심에 든 아이디얼로 나누기) $I$가 $L$의 부분공간이고 $I \subseteq Z(L)$이면 $I$는 $L$의 아이디얼이고, $L$이 멱영인 것은 정확히 $L/I$가 멱영일 때이다. 특히 다음 셋은 서로 동치이다: $L$이 멱영이다, $L/Z(L)$이 멱영이다, $\operatorname{Ran} \operatorname{ad}$가 멱영이다.
5. (중심과의 만남) $L$이 멱영이고 $I$가 $L$의 아이디얼이며 $I \ne \{0_L\}$이면 $I \cap Z(L) \ne \{0_L\}$이다. 특히 $L$이 멱영이고 $L \ne \{0_L\}$이면 $Z(L) \ne \{0_L\}$이다.
6. (딸림 표현의 합성) $L^{[k+1]} = \{0_L\}$인 것은 정확히 $L$의 원소의 길이 $k$인 모든 열 $x_1, \dots, x_k$에서
   $$
   \operatorname{ad}(x_1) \circ \cdots \circ \operatorname{ad}(x_k) = o
   $$
   일 때이다. 따라서 $L$이 멱영이면, 모든 $x \in L$에서 $\operatorname{ad}(x)^k = o$인 $k$가 ($x$와 무관하게) 하나 있다.
7. (아이디얼의 열) $L$이 멱영인 것은 정확히 정수 $m \ge 0$과 $L$의 아이디얼 $I_0, \dots, I_m$이 있어 $I_0 = L$, $I_m = \{0_L\}$이고 $0 \le k < m$인 모든 정수 $k$에서 $I_{k+1} \subseteq I_k$이며 $[L, I_k] \subseteq I_{k+1}$일 때이다.
:::

:::english
Let $F$ be a field and $L$ a Lie algebra over $F$. Lie subalgebras, ideals, abelian, homomorphisms, isomorphic and the adjoint representation $\operatorname{ad}$ are those of that entry. The bracket $[U, W]$ of subspaces and the center $Z(L)$ are those of the entry on operations on ideals, centralizers and normalizers, the quotient Lie algebra $L/I$ is that of the entry on quotient Lie algebras, and the derived series $L^{(k)}$ and solvable are those of the entry on solvable Lie algebras. $L(L, L)$ and the zero map $o$ are those of the entry on matrices and linear maps over a field, and the power $T^k$ is that of the entry on substituting a linear map into a polynomial. No assumption is made on the dimension of $L$. Below, $j$, $k$, $l$ are natural numbers, that is, integers $\ge 1$.

**Lower central series.** Define subspaces $L^{[1]}, L^{[2]}, L^{[3]}, \dots$ of $L$ recursively by
$$
L^{[1]} = L, \qquad L^{[k+1]} = [L, L^{[k]}]
$$
and call this the **lower central series** of $L$. $L^{[k]}$ is not a power. If $M$ is a Lie subalgebra of $L$, $M^{[k]}$ is the term of the lower central series of the Lie algebra $M$.

**Nilpotent.** $L$ is a **nilpotent Lie algebra** exactly when there is $k$ with $L^{[k]} = \{0_L\}$. That a Lie subalgebra or an ideal of $L$ is nilpotent means that it is nilpotent as a Lie algebra itself. This is a definition different from calling a linear map or matrix nilpotent when some power of it is $0$, and also from nilpotency of groups. It does not say that all elements are nilpotent matrices.

The following hold.

1. (The terms of the lower central series)
   - (i) $L^{[k]}$ is an ideal of $L$ and $L^{[k+1]} \subseteq L^{[k]}$.
   - (ii) If $L^{[k+1]} = L^{[k]}$, then $L^{[l]} = L^{[k]}$ for every $l \ge k$.
   - (iii) $[L^{[j]}, L^{[k]}] \subseteq L^{[j+k]}$.
   - (iv) $L^{(m)} \subseteq L^{[m+1]}$ for every integer $m \ge 0$. Hence a nilpotent Lie algebra is solvable.
2. (Small Lie algebras) $L$ is abelian exactly when $L^{[2]} = \{0_L\}$. Hence an abelian Lie algebra is nilpotent, and in particular $\{0_L\}$ is nilpotent. If $L$ is not abelian and $\dim_F L = 2$, then for every $k \ge 2$, $L^{[k]} = [L, L]$ is one-dimensional, and $L$ is not nilpotent.
3. (Subalgebras, images, quotients)
   - (i) If $M$ is a Lie subalgebra of $L$, then $M^{[k]} \subseteq L^{[k]}$. Hence if $L$ is nilpotent, so is $M$.
   - (ii) If $L'$ is a Lie algebra over $F$ and $\varphi : L \to L'$ is a Lie algebra homomorphism, then $\varphi(L^{[k]}) = (\operatorname{Ran} \varphi)^{[k]}$. Hence if $L$ is nilpotent, so is $\operatorname{Ran} \varphi$. In particular, if $L$ is nilpotent then every quotient Lie algebra $L/I$ is nilpotent, and of two Lie algebras isomorphic as Lie algebras, if one is nilpotent so is the other.
4. (Dividing by an ideal in the center) If $I$ is a subspace of $L$ with $I \subseteq Z(L)$, then $I$ is an ideal of $L$, and $L$ is nilpotent exactly when $L/I$ is nilpotent. In particular the following three are equivalent: $L$ is nilpotent; $L/Z(L)$ is nilpotent; $\operatorname{Ran} \operatorname{ad}$ is nilpotent.
5. (Meeting the center) If $L$ is nilpotent, $I$ is an ideal of $L$ and $I \ne \{0_L\}$, then $I \cap Z(L) \ne \{0_L\}$. In particular, if $L$ is nilpotent and $L \ne \{0_L\}$, then $Z(L) \ne \{0_L\}$.
6. (Compositions of the adjoint representation) $L^{[k+1]} = \{0_L\}$ exactly when for every sequence $x_1, \dots, x_k$ of length $k$ of elements of $L$,
   $$
   \operatorname{ad}(x_1) \circ \cdots \circ \operatorname{ad}(x_k) = o.
   $$
   Hence if $L$ is nilpotent, there is a single $k$ (independent of $x$) with $\operatorname{ad}(x)^k = o$ for every $x \in L$.
7. (Series of ideals) $L$ is nilpotent exactly when there are an integer $m \ge 0$ and ideals $I_0, \dots, I_m$ of $L$ with $I_0 = L$, $I_m = \{0_L\}$ such that for every integer $k$ with $0 \le k < m$, $I_{k+1} \subseteq I_k$ and $[L, I_k] \subseteq I_{k+1}$.
:::

## 직관

괄호를 되풀이할 때 두 가지 방식이 있습니다. 도함수열은 남은 것끼리만 괄호를 취합니다. 내림 중심열은 남은 것과 **$L$ 전체**의 괄호를 취합니다. 뒤의 것이 더 많은 원소를 남기므로, 이것까지 $\{0\}$이 되라는 요구가 더 셉니다. 그래서 멱영이면 가해이지만 거꾸로는 아닙니다.

(6)은 멱영을 이렇게 읽게 해 줍니다. 원소 $y$에서 시작해 아무 원소와 괄호를 취하고, 그 결과를 또 아무 원소와 괄호로 묶습니다. 무엇을 고르든 정해진 횟수 안에 $0$이 되면 멱영입니다. 계단을 내려가는 것에 견줄 수 있습니다. 괄호를 한 번 취할 때마다 적어도 한 칸 내려가고, 계단의 칸 수는 처음부터 정해져 있습니다.

계단의 맨 아래 칸은 중심입니다. 거기 있는 원소는 무엇과 괄호를 취해도 $0$입니다. $0$이 아닌 아이디얼 $I$ 안에서 계단을 내려가면 아이디얼이라 $I$를 벗어나지 않고, $0$이 되기 바로 앞 칸의 원소가 $I$와 중심에 함께 듭니다. 이것이 (5)입니다.

가해와 달리, 아이디얼과 몫이 둘 다 멱영이라고 전체가 멱영이 되지는 않습니다. 대신 (4)가 성립합니다. 아이디얼이 중심 안에 있으면 됩니다.

## 성질의 증명

:::proof
**쓰는 사실.** "LA의 (n)"은 [[lie-algebra|리 대수]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "몫의 (n)"은 [[quotient-lie-algebra|몫 리 대수]], "정리의 (n)"은 [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (n)이다.

**1의 증명.** (i) $L^{[1]} = L$은 아이디얼이다. $L^{[k]}$가 아이디얼이면 괄호의 (2)의 (v)에 의해 $[L, L^{[k]}]$도 아이디얼이고 $L^{[k]}$에 포함된다.

(ii) $l \ge k$이고 $L^{[l]} = L^{[k]}$이면 $L^{[l+1]} = [L, L^{[k]}] = L^{[k+1]} = L^{[k]}$이다.

(iii) $j$에 관한 귀납법으로, 모든 $k$에서 성립함을 보인다. $j = 1$이면 $[L, L^{[k]}] = L^{[k+1]}$이다. $j$에서 성립한다고 하자. $L^{[j+1]}$의 원소는 $[x, y]$($x \in L$, $y \in L^{[j]}$)의 유한 합이므로, 괄호의 (2)의 (i)에 의해 $z \in L^{[k]}$일 때 $[[x, y], z] \in L^{[j+k+1]}$임을 보이면 된다. LA의 (1)의 (ii)에 의해
$$
[[x, y], z] = [x, [y, z]] - [y, [x, z]]
$$
이다. 귀납 가정에 의해 $[y, z] \in L^{[j+k]}$이므로 첫 항은 $L^{[j+k+1]}$에 속한다. $[x, z] \in L^{[k+1]}$이므로 귀납 가정을 $k + 1$에 쓰면 둘째 항도 $L^{[j+k+1]}$에 속한다.

(iv) $m = 0$이면 두 쪽이 $L$이다. $L^{(m)} \subseteq L^{[m+1]}$이면 괄호의 (2)의 (ii)에 의해
$$
\begin{aligned}
L^{(m+1)} &= [L^{(m)}, L^{(m)}] \\
&\subseteq [L, L^{[m+1]}] = L^{[m+2]}
\end{aligned}
$$
이다. $L^{[k]} = \{0_L\}$이면 $L^{(k-1)} = \{0_L\}$이다.

**2의 증명.** 첫 문장은 괄호의 (2)의 (vi)이다. $L$이 가환이 아니고 $\dim_F L = 2$이면 [[simple-lie-algebra|단순 리 대수]]의 (4)의 (ii)에 의해 $[x, y] = y$인 기저 $x, y$가 있고 $L^{[2]} = [L, L] = \operatorname{span}_F(y)$이다. $y = [x, y] \in [L, L^{[2]}] = L^{[3]}$이므로 (1)의 (i)과 함께 $L^{[3]} = L^{[2]}$이다. (1)의 (ii)에 의해 그 뒤의 항도 모두 같고 $\{0_L\}$이 아니다.

**3의 증명.** (i) $M^{[1]} = M \subseteq L^{[1]}$이고, $M^{[k]} \subseteq L^{[k]}$이면 $M^{[k+1]} = [M, M^{[k]}] \subseteq [L, L^{[k]}]$이다. (ii) $k = 1$이면 두 쪽이 $\operatorname{Ran} \varphi$이다. $k$에서 성립하면 정리의 (5)의 (i)에 의해
$$
\begin{aligned}
\varphi(L^{[k+1]}) &= [\varphi(L), \varphi(L^{[k]})] \\
&= (\operatorname{Ran} \varphi)^{[k+1]}
\end{aligned}
$$
이다. 몫에는 전사 준동형 $\pi_I$를, 동형에는 동형사상과 그 역함수를 넣는다.

**4의 증명.** $I$는 아이디얼이다(괄호의 (3)의 (ii)). $L$이 멱영이면 (3)에 의해 $L/I$도 멱영이다. 거꾸로 $(L/I)^{[k]}$가 영벡터만의 부분공간이면 (3)의 (ii)에 의해 $\pi_I(L^{[k]})$가 그러하므로 $L^{[k]} \subseteq I \subseteq Z(L)$이고, 따라서 $L^{[k+1]} = [L, L^{[k]}] = \{0_L\}$이다. $L/Z(L)$은 $\operatorname{Ran} \operatorname{ad}$와 리 대수로서 동형이므로(정리의 (6)) (3)의 (ii)에 의해 마지막 문장이 나온다.

**5의 증명.** $J_1 = I$, $J_{k+1} = [L, J_k]$로 둔다. 귀납법으로 $J_k$는 $L$의 아이디얼이고 $J_k \subseteq I$이며 $J_k \subseteq L^{[k]}$이다. $L$이 멱영이므로 $J_k = \{0_L\}$인 $k$가 있다. 그 가운데 가장 작은 것([[well-ordering-principle|정렬 원리]]의 (2))을 $r$라 하면 $J_1 = I \ne \{0_L\}$이므로 $r \ge 2$이다. $J_{r-1} \ne \{0_L\}$이고 $[L, J_{r-1}] = J_r = \{0_L\}$이므로 $J_{r-1} \subseteq I \cap Z(L)$이다. 마지막 문장은 $I = L$인 경우이다.

**6의 증명.** 길이 $k$인 열 $x_1, \dots, x_k$와 $y \in L$에 대한 원소
$$
\begin{aligned}
&\operatorname{ad}(x_1) \cdots \operatorname{ad}(x_k)\,y \\
&\quad = [x_1, [x_2, \dots, [x_k, y] \cdots ]]
\end{aligned}
$$
전체를 $S_k$라 하고, $L^{[k+1]}$의 모든 원소가 $S_k$의 원소의 유한 합임을 $k$에 관한 귀납법으로 보인다. $S_k \subseteq L^{[k+1]}$은 정의에서 바로 나온다. $k = 1$이면 부분공간의 괄호 $[L, L]$의 정의이다. $k$에서 성립하면, $L^{[k+2]}$의 원소는 $[x, z]$($x \in L$, $z \in L^{[k+1]}$)의 유한 합이고 $z$는 $S_k$의 원소의 유한 합이며, $s \in S_k$이면 $[x, s] \in S_{k+1}$이다. 따라서 $L^{[k+1]} = \{0_L\}$인 것은 정확히 $S_k$의 원소가 모두 $0_L$일 때, 곧 이런 합성이 모두 $o$일 때이다.

$L$이 멱영이면 $L^{[l]} = \{0_L\}$인 $l$이 있고, (1)의 (i)에 의해 $L^{[l+1]} = \{0_L\}$이다. $x_1 = \cdots = x_l = x$로 두면 $\operatorname{ad}(x)^l = o$이다.

**7의 증명.** $L^{[m+1]} = \{0_L\}$인 $m \ge 0$이 있으면 $I_k = L^{[k+1]}$로 두면 된다. 거꾸로 이런 열이 있으면 $0 \le k \le m$에서 $L^{[k+1]} \subseteq I_k$이다. $k = 0$이면 같고, $k < m$에서 성립하면 $L^{[k+2]} = [L, L^{[k+1]}] \subseteq [L, I_k] \subseteq I_{k+1}$이다. $k = m$에서 $L^{[m+1]} = \{0_L\}$이다.
:::

## 예시와 반례

:::example[하이젠베르크 리 대수]
$E_{i,j}$를 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 $3 \times 3$ [[matrix-over-a-ring|행렬]]이라 하고, $p = E_{1,2}$, $q = E_{2,3}$, $z = E_{1,3}$이라 합시다. $[p, q] = z$이고 $[p, z] = [q, z] = O$이므로 $L = \operatorname{span}_F(p, q, z)$는 $\mathfrak{gl}_3(F)$의 $3$차원 부분 리 대수입니다. $L^{[2]} = \operatorname{span}_F(z)$, $L^{[3]} = \{O\}$이므로 멱영이고, 가환은 아닙니다. 중심은 $\operatorname{span}_F(z)$입니다. 이 리 대수를 **하이젠베르크 리 대수**라 부릅니다.
:::

:::example[표수 2에서 달라지는 sl₂]
$F$에서 $1 + 1 = 0$이라 합시다. $E_{i,j}$를 $(i, j)$ 성분만 $1$인 $2 \times 2$ 행렬이라 하면 $\mathfrak{sl}_2(F)$의 기저는 $E_{1,2}$, $E_{2,1}$, $E_{1,1} - E_{2,2}$이고, $-1 = 1$이므로 셋째는 단위행렬 $I_2$입니다. $I_2$는 모든 행렬과 교환하고 $[E_{1,2}, E_{2,1}] = I_2$이므로 $L^{[2]} = \operatorname{span}_F(I_2)$, $L^{[3]} = \{O\}$입니다. 이 체 위에서 $\mathfrak{sl}_2(F)$는 단순이기는커녕 멱영입니다.
:::

:::counterexample[아이디얼과 몫이 멱영이어도 전체는 아닐 수 있다]
$[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수 $L$에서 $I = \operatorname{span}_F(y)$는 아이디얼입니다. $I$와 $L/I$는 둘 다 $1$차원이라 가환이고 멱영이지만, (2)에 의해 $L$은 멱영이 아닙니다. $L$은 가해이므로 이것은 가해이지만 멱영이 아닌 리 대수의 예이기도 합니다. $Z(L) = \{0_L\}$이어서 $I$는 중심에 들지 않고, (4)를 쓸 수 없습니다.
:::

:::counterexample[멱영행렬이 아닌 원소가 있는 멱영 리 대수]
$\mathfrak{gl}_2(F)$의 대각행렬 전체 $L$은 가환이므로 멱영 리 대수입니다. 그러나 $I_2 \in L$의 거듭제곱은 모두 $I_2 \ne O$이므로 $I_2$는 멱영행렬이 아닙니다. 멱영 리 대수라는 말은 원소의 거듭제곱이 아니라 괄호에 관한 것입니다. $\operatorname{ad}(I_2)$는 $L$ 위의 영사상이므로 (6)과는 어긋나지 않습니다.
:::

## 확인 질문

:::check[$L$이 멱영이고 $Z(L)$이 $1$차원이면, $L$의 $\{0_L\}$ 아닌 두 아이디얼의 교집합이 $\{0_L\}$일 수 있는가?]
없습니다. (5)에 의해 두 아이디얼은 저마다 $Z(L)$과 $\{0_L\}$ 아닌 부분공간에서 만납니다. $Z(L)$이 $1$차원이므로 그 부분공간은 $Z(L)$ 전체이고, 두 아이디얼은 모두 $Z(L)$을 포함합니다.
:::

:::check[$L$이 멱영이고 $x, y \in L$이 $[x, y] = y$를 만족하면 $y$는 무엇인가?]
$y = 0_L$입니다. $\operatorname{ad}(x)y = y$이므로 모든 $k$에서 $\operatorname{ad}(x)^k y = y$인데, (6)에 의해 어떤 $k$에서는 $\operatorname{ad}(x)^k = o$입니다.
:::
