---
title: 영 부분군과 순열 표현 M^α
title_en: Young subgroups and the permutation representations M^α
aliases: [영 부분군, 영 가군, 단어 위의 순열 표현, Young subgroup, Young module, permutation module of a composition, M^λ]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 글자마다 나오는 횟수를 정한 길이 n 인 단어 위에 대칭군이 자리를 옮겨 추이적으로 작용한다. 한 단어의 안정자가 영 부분군이고, 이 작용의 순열 표현은 영 부분군의 자명한 표현을 유도한 것이며, 그 안에 기약 표현이 들어 있는 개수는 영 부분군이 고정하는 벡터의 차원이다.
requires: [finite-set, number-of-elements-is-unique, injective-surjective-bijective, function-composition, inverse-function, integer-partition, words-with-prescribed-letter-counts, finite-sums-in-a-ring, finite-product, binomial-coefficient, factorial, factorial-from-zero, symmetric-group, order-of-symmetric-group, group-action, group-action-examples, orbit-of-an-action, orbits-of-a-permutation, stabilizer-and-fixed-points, orbit-stabilizer-theorem, left-coset, function-space-on-a-finite-set, permutation-representation, character-of-permutation-representation, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, character-of-a-representation, complex-field, multiplicity-of-irreducible-representation, induced-representation, induced-representation-examples, frobenius-reciprocity, dimension-of-fixed-vectors, permutation-representation-splits, character-table-of-s4, cycle-permutation, sign-of-a-permutation, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.3.3. Tabloids, Definition 5.3.6 (p.275), Proposition 5.3.8 (pp.276–277); 5.3.4. The symmetric group acts on tableaux and tabloids, Definition 5.3.10 (p.277), Proposition 5.3.13 (pp.281–283), Exercise 5.3.2 (p.284); 5.3.5. Young modules, Definition 5.3.15, Example 5.3.16 (p.285), Example 5.3.17 (pp.285–286); 5.4.1. Definition and examples, Example 5.4.3 (p.288), Example 5.4.4 (p.289); 5.5.1. Row symmetrizers and column antisymmetrizers, Proposition 5.5.7 (a) (p.299); 5.2.3. The hook length formula, Exercise 5.2.1 (p.269)"
    checked: original
    note: "출처의 Young module 은 타블로이드 전체의 집합 위의 순열 표현이고, 타블로이드는 같은 행에 같은 글자가 든 타블로의 동치류이다. 이 항목은 동치류 대신 글자마다 그 행 번호를 적은 단어를 쓰고, 분할이 아닌 합성열에도 같은 정의를 쓴다. (1)의 추이성은 Proposition 5.3.13 (c)에 해당한다. Exercise 5.3.2 는 R(T) 의 왼쪽 잉여류의 집합과 타블로이드의 집합이 S_n 의 작용까지 같다는 것으로, (4)의 증명의 첫 단계이다. (7)의 세 경우는 Example 5.3.16, Example 5.3.17 과 Example 5.4.3 에 있고, (ii)는 Example 5.4.4 에도 있다. Proposition 5.5.7 (a)는 행 부분군의 원소의 개수를 행의 칸 수의 계승의 곱으로 준다. (2)의 |S_α| 에 해당한다. Exercise 5.2.1 (b)는 행마다 커지는 타블로가 n!/(λ₁!λ₂!⋯λ_k!)개라는 것이고, Proposition 5.3.8 의 전단사를 거치면 (2)의 단어의 개수이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn (p.60), Theorem 4.46 과 그 증명 (pp.60–61)"
    checked: original
    note: "출처는 표준으로 채운 타블로의 행 부분군 P_λ 의 자명한 표현을 유도한 표현을 U_λ 라 한다. (4)에 의해 이 항목의 M^λ 과 동형이다. 출처는 U_λ 의 지표를 다항식의 계수로 적는다(Theorem 4.46)."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.3. Bialgebra and double cosets, Definition 4.3.1 (pp.117–118), Definition 4.3.2 (p.118)"
    checked: original
    note: "출처는 0 을 허락하는 합성열을 almost-composition 이라 부르고, 그 항들을 크기로 하는 블록마다 따로 움직이는 부분군을 'Young subgroup' S_α 라 한다. 이 항목의 S_α 와 같은 부분군이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\alpha = (\alpha_1, \dots, \alpha_r)$는 $n$의 합성열이다. $n \ge 1$이므로 $r \ge 1$이다. 합성열, 수의 분할, 합성열을 크기순으로 놓은 분할 $\alpha^+$는 [[integer-partition|수의 분할과 합성열]], 단어는 [[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]], $S_n$과 그 항등원 $e$는 [[symmetric-group|대칭군]]의 것이다. 작용은 [[group-action|군의 작용]], 추이적 작용은 [[orbit-of-an-action|궤도]], 안정자는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것이다. $\mathbb{C}^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 순열 표현 $(\mathbb{C}^X, \rho_X)$와 정칙 표현은 [[permutation-representation|순열 표현과 정칙 표현]], 표현은 [[representation-of-a-group|군의 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 자명한 표현과 제한 $\rho|_H$는 [[representation-examples|표현의 예]], 유도 표현은 [[induced-representation|유도 표현]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. $m!$은 [[factorial-from-zero|0부터의 계승]]의 것이고($0! = 1$), 자연수의 열의 곱은 [[finite-product|유한 곱]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**글자의 개수가 $\alpha$인 단어.** 글자 $1, \dots, r$로 쓴 길이 $n$인 단어 가운데 글자 $i$가 $\alpha_i$번 나오는 것 전체의 집합을
$$
\begin{aligned}
X_\alpha = \{&f : f \text{는 } \{1, \dots, n\} \text{에서} \\
&\{1, \dots, r\} \text{로의 함수이고,} \\
&1 \le i \le r \text{이면} \\
&|f^{-1}(\{i\})| = \alpha_i\}
\end{aligned}
$$
로 쓴다. $\sigma \in S_n$과 $f \in X_\alpha$에 대하여 $\sigma \cdot f = f \circ \sigma^{-1}$로 정한다. 곧 $\sigma \cdot f$는 $f$의 $x$번째 글자를 $\sigma(x)$번째 자리로 옮긴 단어이다.

**영 부분군.** $0 \le i \le r$일 때 $s_i = \alpha_1 + \cdots + \alpha_i$로 두고($s_0 = 0$, $s_r = n$), $1 \le i \le r$일 때 $B_i = \{x \in \mathbb{Z} : s_{i-1} < x \le s_i\}$라 한다. $\alpha_i = 0$이면 $B_i = \emptyset$이다. $x \in B_i$에서의 값이 $i$인 단어를 $b_\alpha$라 하면 $b_\alpha \in X_\alpha$이다. $b_\alpha$는 $1$을 $\alpha_1$번, $2$를 $\alpha_2$번, …, $r$를 $\alpha_r$번 이어 적은 단어이다.
$$
S_\alpha = \{\sigma \in S_n : b_\alpha \circ \sigma = b_\alpha\}
$$
를 $\alpha$의 **영 부분군**(Young subgroup)이라 한다.

다음이 성립한다. (1)에 의해 $S_n$은 유한집합 $X_\alpha$에 작용하고, 그 순열 표현 $(\mathbb{C}^{X_\alpha}, \rho_{X_\alpha})$를 $M^\alpha$로 쓴다. 공간 $\mathbb{C}^{X_\alpha}$도 $M^\alpha$로 쓴다. 곧 $M^\alpha$는 기저가 $e_f$($f \in X_\alpha$)이고 $\rho_{X_\alpha}(\sigma)e_f = e_{\sigma \cdot f}$인 표현이다.

1. (추이적인 작용) $X_\alpha$는 공집합이 아닌 유한집합이고, $\sigma \cdot f = f \circ \sigma^{-1}$은 $S_n$의 $X_\alpha$ 위의 추이적 작용이다.
2. (안정자와 개수) $f \in X_\alpha$의 안정자는 $\{\sigma \in S_n : f \circ \sigma = f\}$이고, 이것은 $1 \le i \le r$인 모든 $i$에서 $\sigma(f^{-1}(\{i\})) = f^{-1}(\{i\})$인 $\sigma$ 전체의 집합이다. 따라서 $S_\alpha$는 $b_\alpha$의 안정자이고, 모든 $i$에서 $\sigma(B_i) = B_i$인 $\sigma \in S_n$ 전체로 이루어진 부분군이다. $f = \tau \cdot b_\alpha$이면 $f$의 안정자는 $\tau S_\alpha \tau^{-1}$이다. 또
   $$
   \begin{gathered}
   |S_\alpha| = \alpha_1!\, \alpha_2! \cdots \alpha_r!, \\
   |X_\alpha| \cdot |S_\alpha| = n!
   \end{gathered}
   $$
   이고, 모든 $f \in X_\alpha$의 안정자는 원소를 $|S_\alpha|$개 갖는다.
3. (작용을 지키는 전단사) $G$가 유한군이고 유한집합 $X$, $Y$에 작용하며, 모든 $g \in G$, $x \in X$에서 $\varphi(g \cdot x) = g \cdot \varphi(x)$인 [[injective-surjective-bijective|전단사]] $\varphi : X \to Y$가 있다고 하자. 그러면 모든 $x \in X$에서 $e_x$를 $e_{\varphi(x)}$로 보내는 선형사상은 $(\mathbb{C}^X, \rho_X)$에서 $(\mathbb{C}^Y, \rho_Y)$로의 표현의 동형사상이다.
4. (유도 표현) $\mathbb{C}^1$ 위의 $S_\alpha$의 자명한 표현을 $S_n$으로 유도한 표현은 $M^\alpha$와 동형이다. 곧 $M^\alpha \cong \operatorname{Ind}_{S_\alpha}^{S_n} \mathbb{C}^1$이다.
5. (기약 성분의 개수) $S_n$의 표현 $(V, \rho)$와 부분군 $H$에 대하여 $V^H = \{v \in V : \text{모든 } \sigma \in H \text{에서 } \rho(\sigma)v = v\}$로 쓴다. $(V, \rho)$가 기약 표현이면 $M^\alpha$에서 $(V, \rho)$의 기약 성분의 개수는 $\dim_{\mathbb{C}} V^{S_\alpha}$이다.
6. (항의 순서와 $0$) $\beta$도 $n$의 합성열이고 $\alpha^+ = \beta^+$라 하자. 곧 모든 자연수 $k$에서 값이 $k$인 항의 개수가 $\alpha$와 $\beta$에서 같다고 하자. 그러면 $M^\alpha \cong M^\beta$이고, $S_\beta = \tau S_\alpha \tau^{-1}$인 $\tau \in S_n$이 있으며, $S_n$의 모든 표현 $(V, \rho)$에서 $\dim_{\mathbb{C}} V^{S_\alpha} = \dim_{\mathbb{C}} V^{S_\beta}$이다. 특히 $\alpha$ 대신 분할 $\alpha^+$를 써도 된다.
7. (세 가지 경우)
   - (i) $S_{(n)} = S_n$이고 $M^{(n)}$은 $1$차원 자명한 표현이다.
   - (ii) $X_{(1^n)} = S_n$이고 $S_{(1^n)} = \{e\}$이며 $M^{(1^n)}$은 $S_n$의 정칙 표현과 동형이다.
   - (iii) $n \ge 2$라 하자. $x \in \{1, \dots, n\}$에 대하여 $x$에서 값이 $2$이고 나머지 자리에서 값이 $1$인 단어를 $w_x$라 하면, $x$에 $w_x$를 대응시키는 것은 $\{1, \dots, n\}$에서 $X_{(n-1, 1)}$로의 전단사이고 $\sigma \cdot w_x = w_{\sigma(x)}$이다. 따라서 $M^{(n-1, 1)}$은 $S_n$의 $\{1, \dots, n\}$ 위의 순열 표현과 동형이다.
8. (지표) $\sigma \in S_n$에서 $M^\alpha$의 지표의 값은 $f \circ \sigma = f$인 $f \in X_\alpha$의 개수, 곧 $\sigma$의 궤도마다 한 글자만 적힌 $X_\alpha$의 단어의 개수이다. 여기서 $\sigma$의 궤도는 [[orbits-of-a-permutation|치환의 궤도]]의 것이다.

기호 $s_i$, $B_i$, $w_x$는 $\alpha$를 정한 자리에서 이 항목을 인용할 때만 쓴다. 증명에서 정수의 계산과 부등식에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $n$ be a natural number and $\alpha = (\alpha_1, \dots, \alpha_r)$ a weak composition of $n$. Since $n \ge 1$, we have $r \ge 1$. Weak compositions, integer partitions and the partition $\alpha^+$ obtained by sorting a weak composition are as in the entry on integer partitions; words are as in the entry on words with prescribed letter counts; $S_n$ with identity $e$ is the symmetric group. Actions, transitive actions and stabilizers are as in their entries. $\mathbb{C}^X$ and the functions $e_x$ supported at one point, the permutation representation $(\mathbb{C}^X, \rho_X)$ and the regular representation, representations, isomorphism $\cong$ of representations, trivial representations and restrictions $\rho|_H$, induced representations, and the number of irreducible constituents (multiplicity) are as in their entries. $m!$ is the factorial starting from $0$ ($0! = 1$), and products of sequences of natural numbers are finite products. Real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

**Words with letter counts $\alpha$.** We write
$$
\begin{aligned}
X_\alpha = \{&f : f \text{ is a function from} \\
&\{1, \dots, n\} \text{ to } \{1, \dots, r\}, \\
&|f^{-1}(\{i\})| = \alpha_i \text{ for } 1 \le i \le r\}
\end{aligned}
$$
for the set of all words of length $n$ in the letters $1, \dots, r$ in which the letter $i$ occurs $\alpha_i$ times. For $\sigma \in S_n$ and $f \in X_\alpha$ we put $\sigma \cdot f = f \circ \sigma^{-1}$. That is, $\sigma \cdot f$ is the word obtained by moving the $x$th letter of $f$ to position $\sigma(x)$.

**Young subgroup.** For $0 \le i \le r$ put $s_i = \alpha_1 + \cdots + \alpha_i$ ($s_0 = 0$, $s_r = n$), and for $1 \le i \le r$ let $B_i = \{x \in \mathbb{Z} : s_{i-1} < x \le s_i\}$. If $\alpha_i = 0$ then $B_i = \emptyset$. Let $b_\alpha$ be the word whose value at $x \in B_i$ is $i$; then $b_\alpha \in X_\alpha$. It is the word in which $1$ is written $\alpha_1$ times, then $2$ is written $\alpha_2$ times, and so on up to $r$ written $\alpha_r$ times. We call
$$
S_\alpha = \{\sigma \in S_n : b_\alpha \circ \sigma = b_\alpha\}
$$
the **Young subgroup** of $\alpha$.

The following hold. By (1), $S_n$ acts on the finite set $X_\alpha$; we write $M^\alpha$ for its permutation representation $(\mathbb{C}^{X_\alpha}, \rho_{X_\alpha})$. The space $\mathbb{C}^{X_\alpha}$ is also written $M^\alpha$. So $M^\alpha$ is the representation with basis $e_f$ ($f \in X_\alpha$) and $\rho_{X_\alpha}(\sigma)e_f = e_{\sigma \cdot f}$.

1. (Transitive action) $X_\alpha$ is a nonempty finite set, and $\sigma \cdot f = f \circ \sigma^{-1}$ is a transitive action of $S_n$ on $X_\alpha$.
2. (Stabilizers and counts) The stabilizer of $f \in X_\alpha$ is $\{\sigma \in S_n : f \circ \sigma = f\}$, which is the set of all $\sigma$ with $\sigma(f^{-1}(\{i\})) = f^{-1}(\{i\})$ for every $i$ with $1 \le i \le r$. Hence $S_\alpha$ is the stabilizer of $b_\alpha$, and it is the subgroup of all $\sigma \in S_n$ with $\sigma(B_i) = B_i$ for every $i$. If $f = \tau \cdot b_\alpha$, the stabilizer of $f$ is $\tau S_\alpha \tau^{-1}$. Moreover
   $$
   \begin{gathered}
   |S_\alpha| = \alpha_1!\, \alpha_2! \cdots \alpha_r!, \\
   |X_\alpha| \cdot |S_\alpha| = n!,
   \end{gathered}
   $$
   and the stabilizer of every $f \in X_\alpha$ has $|S_\alpha|$ elements.
3. (Bijections compatible with the actions) Let a finite group $G$ act on finite sets $X$ and $Y$, and let $\varphi : X \to Y$ be a bijection with $\varphi(g \cdot x) = g \cdot \varphi(x)$ for all $g \in G$, $x \in X$. Then the linear map sending $e_x$ to $e_{\varphi(x)}$ for every $x \in X$ is an isomorphism of representations from $(\mathbb{C}^X, \rho_X)$ to $(\mathbb{C}^Y, \rho_Y)$.
4. (Induced representation) The representation of $S_n$ induced from the trivial representation of $S_\alpha$ on $\mathbb{C}^1$ is isomorphic to $M^\alpha$. That is, $M^\alpha \cong \operatorname{Ind}_{S_\alpha}^{S_n} \mathbb{C}^1$.
5. (Multiplicities) For a representation $(V, \rho)$ of $S_n$ and a subgroup $H$ we write $V^H = \{v \in V : \rho(\sigma)v = v \text{ for all } \sigma \in H\}$. If $(V, \rho)$ is irreducible, then the multiplicity of $(V, \rho)$ in $M^\alpha$ is $\dim_{\mathbb{C}} V^{S_\alpha}$.
6. (Order of the terms and zeros) Let $\beta$ also be a weak composition of $n$ with $\alpha^+ = \beta^+$; that is, for every natural number $k$ the number of terms equal to $k$ is the same in $\alpha$ and in $\beta$. Then $M^\alpha \cong M^\beta$, there is $\tau \in S_n$ with $S_\beta = \tau S_\alpha \tau^{-1}$, and $\dim_{\mathbb{C}} V^{S_\alpha} = \dim_{\mathbb{C}} V^{S_\beta}$ for every representation $(V, \rho)$ of $S_n$. In particular $\alpha$ may be replaced by the partition $\alpha^+$.
7. (Three cases)
   - (i) $S_{(n)} = S_n$, and $M^{(n)}$ is the trivial representation of dimension $1$.
   - (ii) $X_{(1^n)} = S_n$, $S_{(1^n)} = \{e\}$, and $M^{(1^n)}$ is isomorphic to the regular representation of $S_n$.
   - (iii) Let $n \ge 2$. For $x \in \{1, \dots, n\}$ let $w_x$ be the word with value $2$ at $x$ and value $1$ at all other positions. Sending $x$ to $w_x$ is a bijection from $\{1, \dots, n\}$ to $X_{(n-1, 1)}$, and $\sigma \cdot w_x = w_{\sigma(x)}$. Hence $M^{(n-1, 1)}$ is isomorphic to the permutation representation of $S_n$ on $\{1, \dots, n\}$.
8. (Character) The value of the character of $M^\alpha$ at $\sigma \in S_n$ is the number of $f \in X_\alpha$ with $f \circ \sigma = f$, that is, the number of words in $X_\alpha$ that have a single letter on each orbit of $\sigma$. Here orbits of $\sigma$ are as in the entry on orbits of a permutation.

The symbols $s_i$, $B_i$, $w_x$ are used only when this entry is cited with $\alpha$ fixed. In the proof we use, about computations and inequalities of integers, the rules of computation accepted in the statement of the well-ordering principle.
:::

## 직관

$n$명을 이름표 $1, \dots, r$가 붙은 방에 나누어 넣는데, $i$번 방에는 정확히 $\alpha_i$명을 넣는다고 합시다. 넣는 방법 하나가 단어 $f$이고, $f(x)$는 $x$번 사람의 방 번호입니다. 사람들의 번호를 치환 $\sigma$로 바꾸면 방 배정도 따라 바뀝니다. $\sigma(x)$번이 된 사람은 여전히 $f(x)$번 방에 있으므로 새 배정의 $\sigma(x)$에서의 값이 $f(x)$이고, 이것이 $f \circ \sigma^{-1}$입니다. 방마다 정원이 정해져 있으니 어느 배정에서든 번호를 알맞게 바꾸면 다른 배정이 됩니다. 배정을 바꾸지 않는 치환은 방 안에서만 번호를 섞는 것이고, 방마다 $\alpha_i!$가지입니다. 여기서 (1)과 (2)가 나옵니다.

방의 이름표를 바꾸거나 정원이 $0$인 방을 더해도 사람들이 나뉘는 방식은 그대로입니다. 이것이 (6)입니다.

$S_n$의 기약 표현을 찾으려면 우선 그것들이 들어 있는 큰 표현이 필요합니다. 정칙 표현은 모두를 담지만 차원이 $n!$이어서 $n$이 조금만 커도 다루기 어렵습니다. $M^\alpha$는 정칙 표현 $M^{(1^n)}$과 자명한 표현 $M^{(n)}$ 사이에서 크기를 조절한 표현입니다. (5)는 어떤 기약 표현이 $M^\alpha$에 몇 번 들어 있는지를 "영 부분군이 고정하는 벡터가 얼마나 있는가"로 바꾸어 줍니다.

## 증명

:::idea
단어의 안정자는 글자마다 그 글자가 놓인 자리들의 집합을 자신으로 보내는 치환이다. 단어의 개수를 마지막 글자의 자리로 나누어 세면 안정자의 크기가 나온다. 나머지는 궤도와 잉여류의 대응, 프로베니우스 상호법칙, 글자의 이름을 바꾸는 전단사로 얻는다.
:::

:::hint
두 단어 $f, g \in X_\alpha$가 있을 때 $\sigma \cdot f = g$인 $\sigma$를 어떻게 만드는가? 글자 $i$가 놓인 자리들을 견주어 본다.
:::

:::hint
$S_\alpha$의 자명한 표현과 $S_n$의 기약 표현 $V$를 프로베니우스 상호법칙에 넣으면, $V$를 $S_\alpha$로 제한한 것에서 무엇을 세게 되는가?
:::

:::hint
$\alpha$와 $\beta$에서 값이 같은 항끼리 짝지으면 글자를 바꾸는 규칙이 하나 나온다. 단어의 글자를 이 규칙으로 바꾸는 것은 자리를 옮기는 작용과 교환되는가?
:::

:::proof
**(3)의 증명.** 유한집합 위의 함수 공간의 (6)에 의해 모든 $x$에서 $Re_x = e_{\varphi(x)}$인 선형사상 $R : \mathbb{C}^X \to \mathbb{C}^Y$가 하나 있다. $\varphi^{-1}$에서도 같은 방법으로 $e_y$를 $e_{\varphi^{-1}(y)}$로 보내는 선형사상을 얻고, 두 합성은 한 점의 함수를 고정하므로 같은 항목의 (6)에 의해 항등함수이다. 따라서 $R$은 전단사이다. $g \in G$, $x \in X$이면 $R\rho_X(g)e_x = e_{\varphi(g \cdot x)} = e_{g \cdot \varphi(x)} = \rho_Y(g)Re_x$이므로, 다시 (6)에 의해 $R \circ \rho_X(g) = \rho_Y(g) \circ R$이다.

**$b_\alpha$가 $X_\alpha$의 원소이다.** 모든 $\alpha_i$가 $0$ 이상이므로 $0 = s_0 \le s_1 \le \cdots \le s_r = n$이다. $x \in \{1, \dots, n\}$이면 $x \le s_i$인 $i \in \{1, \dots, r\}$가 있고, 그런 $i$ 가운데 가장 작은 것에서 $x \in B_i$이다. $i < i'$이고 $x \in B_i$이면 $x \le s_i \le s_{i'-1}$이므로 $x \notin B_{i'}$이다. 따라서 $x$마다 $x \in B_i$인 $i$가 정확히 하나 있고 $b_\alpha$가 정해진다. $b_\alpha^{-1}(\{i\}) = B_i$는 원소를 $s_i - s_{i-1} = \alpha_i$개 갖는다.

**(1)의 증명.** $X_\alpha$는 글자의 개수가 정해진 단어의 집합 $W(\alpha_1, \dots, \alpha_r)$이고 그 항목의 (3)에 의해 유한집합이다. $b_\alpha \in X_\alpha$이므로 공집합이 아니다. $f \in X_\alpha$, $\sigma \in S_n$이면 $(f \circ \sigma^{-1})^{-1}(\{i\}) = \sigma(f^{-1}(\{i\}))$이고 $\sigma$가 단사이므로 이 집합의 원소는 $\alpha_i$개이다. 곧 $\sigma \cdot f \in X_\alpha$이다. $e \cdot f = f$이고
$$
\begin{aligned}
(\sigma\pi) \cdot f &= f \circ (\sigma \circ \pi)^{-1} \\
&= f \circ \pi^{-1} \circ \sigma^{-1} \\
&= \sigma \cdot (\pi \cdot f)
\end{aligned}
$$
이므로 작용이다. $f, g \in X_\alpha$라 하자. $1 \le i \le r$이면 $f^{-1}(\{i\})$와 $g^{-1}(\{i\})$는 모두 원소가 $\alpha_i$개인 정수의 집합이므로, 앞의 것의 $j$번째로 작은 원소를 뒤의 것의 $j$번째로 작은 원소로 보내는 전단사가 있다. $\{1, \dots, n\}$은 $f^{-1}(\{i\})$들로 겹치지 않게 나뉘고 $g^{-1}(\{i\})$들로도 그렇게 나뉘므로, 이 전단사들을 합친 함수 $\sigma$는 $S_n$의 원소이다. 모든 $x$에서 $g(\sigma(x)) = f(x)$이므로 $g = f \circ \sigma^{-1} = \sigma \cdot f$이다. 따라서 작용은 추이적이다.

**(2)의 증명.** $\sigma \cdot f = f$인 것은 $f \circ \sigma^{-1} = f$, 곧 양쪽에 $\sigma$를 합성한 $f = f \circ \sigma$와 같다. $f \circ \sigma = f$이면 $x \in f^{-1}(\{i\})$일 때 $f(\sigma(x)) = i$이므로 $\sigma(f^{-1}(\{i\})) \subseteq f^{-1}(\{i\})$이고, 두 유한집합의 원소의 개수가 같으므로 둘은 같다. 거꾸로 모든 $i$에서 $\sigma(f^{-1}(\{i\})) = f^{-1}(\{i\})$이면 $f(x) = i$일 때 $f(\sigma(x)) = i$이므로 $f \circ \sigma = f$이다. $f = b_\alpha$로 두면 $S_\alpha$에 관한 말을 얻고, 안정자는 부분군이다. $f = \tau \cdot b_\alpha$의 안정자가 $\tau S_\alpha \tau^{-1}$이고 원소의 개수가 $|S_\alpha|$와 같다는 것은 안정자와 고정점의 (3)이다. (1)에 의해 모든 $f \in X_\alpha$가 이 꼴이다.

개수를 센다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)과 (1), [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|X_\alpha| \cdot |S_\alpha| = n!$이다. 그러므로
$$
|X_\alpha| \cdot (\alpha_1!\, \alpha_2! \cdots \alpha_r!) = n!
$$
을 보이면 $|X_\alpha| \ge 1$로 약분하여 $|S_\alpha|$의 식을 얻는다. 먼저 $0 \le k \le m$인 정수에서 $C(m, k) \cdot k! \cdot (m - k)! = m!$이다. $1 \le k \le m - 1$이면 [[binomial-coefficient|이항계수]]의 (6)이고, $k = 0$이거나 $k = m$이면 $C(m, k) = 1$, $0! = 1$에서 나온다.

$1 \le i \le r$인 $i$에 대한 귀납으로 $|W(\alpha_1, \dots, \alpha_i)| \cdot (\alpha_1! \cdots \alpha_i!) = s_i!$을 보인다. $i = 1$이면 $W(\alpha_1)$은 원소가 하나이고 $s_1 = \alpha_1$이다. $i \ge 2$이면 글자의 개수가 정해진 단어의 (2)에 의해 $|W(\alpha_1, \dots, \alpha_i)| = C(s_i, \alpha_i) \cdot |W(\alpha_1, \dots, \alpha_{i-1})|$이고 $s_i - \alpha_i = s_{i-1}$이므로, 귀납 가정에 의해
$$
\begin{aligned}
&|W(\alpha_1, \dots, \alpha_i)| \cdot (\alpha_1! \cdots \alpha_i!) \\
&\quad = C(s_i, \alpha_i) \cdot s_{i-1}! \cdot \alpha_i! = s_i!
\end{aligned}
$$
이다. $i = r$일 때가 구하는 식이다.

**(4)의 증명.** $H = S_\alpha$라 하자. 궤도–안정자 정리의 (1)과 이 항목의 (1), (2)에 의해, $gH$를 $g \cdot b_\alpha$로 보내는 함수 $\psi : S_n/H \to X_\alpha$는 전단사이다. $S_n/H$에 [[group-action-examples|군의 작용의 예]]의 (5)의 작용 $\sigma \cdot (gH) = (\sigma g)H$를 주면 $\psi(\sigma \cdot gH) = (\sigma g) \cdot b_\alpha = \sigma \cdot \psi(gH)$이다. (3)에 의해 $M^\alpha$는 $S_n/H$ 위의 순열 표현과 동형이고, 그것은 [[induced-representation-examples|유도 표현의 예]]의 (3)에 의해 $\operatorname{Ind}_H^{S_n} \mathbb{C}^1$과 동형이다.

**(5)의 증명.** $H = S_\alpha$라 하자. $\mathbb{C}^1$ 위의 $H$의 자명한 표현은 $1$차원이므로 [[irreducible-representation|기약 표현]]이다. 기약 성분의 개수의 (3)과 (4), [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (3)의 (iii)에 의해, $M^\alpha$에서 $(V, \rho)$의 기약 성분의 개수는 $(V, \rho|_H)$에서 $H$의 자명한 표현 $\mathbb{C}^1$의 기약 성분의 개수와 같다. 자명한 표현 $\mathbb{C}^1$의 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)의 $u_H$이므로, 뒤의 수는 기약 성분의 개수의 (2)에 의해 $\langle \chi_{\rho|_H}, u_H \rangle_H$이고, [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (1)을 $H$의 표현 $(V, \rho|_H)$에 쓰면 $\dim_{\mathbb{C}} V^H$이다.

**(6)의 증명.** $\alpha = (\alpha_1, \dots, \alpha_r)$, $\beta = (\beta_1, \dots, \beta_q)$라 하자. 수의 분할과 합성열의 (5)에 의해, 자연수 $k$마다 $\{i : \alpha_i = k\}$와 $\{j : \beta_j = k\}$의 원소의 개수는 $m_k(\alpha^+) = m_k(\beta^+)$로 같다. $k$마다 크기순으로 짝지은 전단사를 합치면, $I = \{i : \alpha_i \ge 1\}$에서 $J = \{j : \beta_j \ge 1\}$로의 전단사 $\eta$로서 모든 $i \in I$에서 $\beta_{\eta(i)} = \alpha_i$인 것을 얻는다.

$f \in X_\alpha$의 값은 모두 $I$에 속하므로 $\eta \circ f$가 정해진다. 글자 $\eta(i)$는 $\eta \circ f$에 $\alpha_i = \beta_{\eta(i)}$번 나오고, $J$에 속하지 않는 글자는 나오지 않으므로 $\eta \circ f \in X_\beta$이다. $X_\beta$의 원소에 $\eta^{-1}$을 합성하는 것이 역함수이므로, $f$에 $\eta \circ f$를 대응시키는 함수 $\varphi : X_\alpha \to X_\beta$는 전단사이다. $\eta \circ (f \circ \sigma^{-1}) = (\eta \circ f) \circ \sigma^{-1}$이므로 $\varphi(\sigma \cdot f) = \sigma \cdot \varphi(f)$이고, (3)에 의해 $M^\alpha \cong M^\beta$이다.

$\varphi$가 단사이고 작용을 지키므로 $f$의 안정자와 $\varphi(f)$의 안정자는 같다. (1)에 의해 $b_\beta = \tau \cdot \varphi(b_\alpha)$인 $\tau \in S_n$이 있고, 안정자와 고정점의 (3)에 의해 $S_\beta = \tau S_\alpha \tau^{-1}$이다. $(V, \rho)$가 $S_n$의 표현이라 하자. $v \in V$에 대하여, $\rho(\tau)v \in V^{S_\beta}$인 것은 모든 $\sigma \in S_\alpha$에서 $\rho(\tau\sigma\tau^{-1})\rho(\tau)v = \rho(\tau)v$, 곧 $\rho(\tau)\rho(\sigma)v = \rho(\tau)v$인 것과 같고, $\rho(\tau)$가 단사이므로 $v \in V^{S_\alpha}$인 것과 같다. 따라서 동형사상 $\rho(\tau)$는 $V^{S_\alpha}$를 $V^{S_\beta}$ 위로 보내고, 두 공간의 차원은 같다. $(\alpha^+)^+ = \alpha^+$이므로 $\beta = \alpha^+$로 둘 수 있다.

**(7)의 증명.** (i) $X_{(n)}$의 원소는 모든 글자가 $1$인 단어 하나이다. 따라서 $S_{(n)} = S_n$이고, 모든 $\sigma$에서 $\rho_{X_{(n)}}(\sigma)$는 $1$차원 공간의 항등함수이다.

(ii) $X_{(1^n)}$의 원소는 $1, \dots, n$이 한 번씩 나오는 함수 $\{1, \dots, n\} \to \{1, \dots, n\}$, 곧 전단사이다. $b_{(1^n)}$은 항등함수이므로 $S_{(1^n)} = \{e\}$이다. $g \in S_n$에 $g^{-1} \in X_{(1^n)}$을 대응시키는 함수 $\varphi$는 전단사이고 $\varphi(\sigma g) = g^{-1} \circ \sigma^{-1} = \sigma \cdot \varphi(g)$이다. 정칙 표현은 왼쪽 곱 작용의 순열 표현이므로 (3)을 쓴다.

(iii) $f \in X_{(n-1, 1)}$에서 글자 $2$는 한 자리 $x$에만 있고 나머지는 모두 $1$이므로 $f = w_x$이다. 거꾸로 $w_x \in X_{(n-1, 1)}$이고 $x \ne y$이면 $w_x \ne w_y$이다. $\sigma \cdot w_x$는 $\sigma(x)$에서 값이 $2$이므로 $w_{\sigma(x)}$이다. (3)을 쓴다.

**(8)의 증명.** [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\sigma$에서의 지표의 값은 $\sigma \cdot f = f$인 $f$의 개수이고, (2)에 의해 이 조건은 $f \circ \sigma = f$이다. $f \circ \sigma = f$이면 모든 정수 $k$에서 $f \circ \sigma^k = f$이므로 $f$는 $\sigma$의 궤도마다 상수이다. 거꾸로 $f$가 궤도마다 상수이면, $x$와 $\sigma(x)$는 같은 궤도에 있으므로 $f(\sigma(x)) = f(x)$이다.
:::

## 예시와 반례

:::example[$n = 3$이고 $\alpha = (2, 0, 1)$인 경우]
단어 $f$를 $f(1)f(2)f(3)$으로 적으면 $X_\alpha$의 원소는 $113$, $131$, $311$의 셋이고 $b_\alpha = 113$입니다. $S_\alpha = \{e, (1\ 2)\}$이고 $3 \cdot 2 = 3!$이 맞습니다. 글자 $2$는 한 번도 나오지 않습니다. $\beta = (2, 1)$에서는 단어가 $112$, $121$, $211$이고, 글자 $3$을 $2$로 바꾸면 두 집합이 서로 옮겨집니다. 영 부분군도 $\{e, (1\ 2)\}$로 같습니다. $\beta = (1, 2)$로 두면 $b_\beta = 122$이고 $S_\beta = \{e, (2\ 3)\}$이어서 $S_\alpha$와 다르지만 켤레입니다.
:::

:::example[$M^{(2, 2)}$에 $S_4$의 $3$차원 표현이 들어 있는 개수]
$V = \{v \in \mathbb{C}^4 : v_1 + v_2 + v_3 + v_4 = 0\}$ 위에 $S_4$가 좌표의 자리를 바꾸어 작용합니다. 이것은 [[permutation-representation-splits|순열 표현의 분해]]의 (3)의 합이 $0$인 부분이고, [[character-table-of-s4|S₄ 의 지표표]]의 지표 $\chi$를 갖는 기약 표현입니다. $S_{(2, 2)} = \{e, (1\ 2), (3\ 4), (1\ 2)(3\ 4)\}$가 고정하는 $v$는 $v_1 = v_2$이고 $v_3 = v_4$인 것이고, 합이 $0$이라는 조건까지 쓰면 $(a, a, -a, -a)$ 꼴입니다. 차원이 $1$이므로 (5)에 의해 $M^{(2, 2)}$에서 $V$의 기약 성분의 개수는 $1$입니다.
:::

:::counterexample[$\sigma \cdot f$를 $f \circ \sigma$로 정한 경우]
$n = 3$, $f = 112$, $\sigma = (1\ 2)$, $\pi = (2\ 3)$이라 합시다. $f \circ \sigma$로 정하면 $\sigma$에 $\pi$를 곱한 $\sigma\pi$가 보내는 단어는 $f \circ \sigma \circ \pi = 121$입니다. 그런데 $\pi$로 먼저 옮기고 $\sigma$로 옮기면 $f \circ \pi \circ \sigma = 211$입니다. 두 단어가 다르므로 작용의 조건 (ii)가 깨집니다. $\sigma^{-1}$을 합성해야 하는 까닭이 이것입니다.
:::

## 확인 질문

:::check[$n = 3$이고 $\alpha = (1, 0, 2)$일 때 $b_\alpha$와 $S_\alpha$는 무엇인가?]
$b_\alpha = 133$입니다. $S_\alpha$는 $1$을 고정하고 $\{2, 3\}$을 자신으로 보내는 치환 전체이므로 $\{e, (2\ 3)\}$입니다. $1! \cdot 0! \cdot 2! = 2$와 맞습니다.
:::

:::check[부호 표현은 어떤 $\alpha$에서 $M^\alpha$에 들어 있는가?]
[[representation-examples|표현의 예]]의 (3)의 부호 표현의 공간 $\mathbb{C}^1$에서 $S_\alpha$가 고정하는 벡터가 $0$만이 아니려면 $S_\alpha$의 모든 원소의 [[sign-of-a-permutation|부호]]가 $1$이어야 합니다. 어떤 $\alpha_i$가 $2$ 이상이면 $B_i$의 두 원소를 바꾸는 호환이 $S_\alpha$에 있으므로 안 됩니다. 모든 $\alpha_i$가 $1$ 이하이면 $S_\alpha = \{e\}$입니다. 따라서 (5)에 의해, 모든 항이 $1$ 이하일 때 기약 성분의 개수가 $1$이고 그 밖에는 $0$입니다.
:::
