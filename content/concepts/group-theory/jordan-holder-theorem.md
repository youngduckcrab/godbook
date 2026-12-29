---
title: 조르당–횔더 정리
title_en: Jordan–Hölder Theorem
aliases: [조르당-횔더 정리, 조르단–횔더 정리, 조성인자, 조성인자의 유일성, Jordan–Hölder theorem, Jordan-Holder theorem, composition factor]
kind: theorem
field: group-theory
msc: ["20E15", "20D30"]
level: undergrad
summary: "한 군의 두 조성열은 길이가 같고, 인자를 동형인 것끼리 짝지을 수 있다. 따라서 어떤 단순군이 인자로 몇 번 나타나는지는 군만으로 정해진다. 조성열이 있는 군에서는 되풀이 없는 부분정규열이 모두 조성열로 세분되고, 정규부분군과 몫군에도 조성열이 있다."
requires: [injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, disjoint-union-count, mathematical-induction, group, subgroup, normal-subgroup, quotient-group, group-isomorphism, simple-group, solvable-group, equivalent-subnormal-series, schreier-refinement-theorem, composition-series, subgroups-of-finite-cyclic-group, number-groups, alternating-group, simplicity-of-alternating-group, subgroups-of-dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.2절 Solvable Groups, Theorem 13.18 Jordan–Hölder (p.164–165), 13.4 Exercises, 연습문제 4(d) (p.166), 연습문제 10 (p.166), 연습문제 17 (p.166), 연습문제 24 (p.167)"
    checked: original
    note: "Theorem 13.18 이 이 항목의 (1)이다. 출처의 증명은 조성열의 길이에 대한 귀납이고, 이 항목의 증명은 출처 연습문제 24 가 시키는 대로 슈라이어 세분 정리를 쓴다. (3)은 출처 연습문제 17, 그 증명에 쓰는 'N 을 항으로 갖는 조성열'은 연습문제 10 과 같은 진술이다. 예시 '이면체군 D₄의 두 조성열'은 출처 연습문제 4(d)(p.166, D₄ 의 조성열을 모두 찾기)의 답의 일부이다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, Theorem [Jordan-Hölder], book/part1/composition-series.tex:361–370; D₄ 의 부분정규열의 예, 47–59"
    checked: original
    note: "출처는 유한군에만 진술하고 슈라이어 세분 정리에서 얻는다. 출처의 증명은 조성열의 세분이 조성열 자신이라고 적고 끝난다. 세분에 되풀이가 생기는 경우를 이 항목은 '부분정규열의 세분과 동치'의 (6)으로 다룬다. 47–59줄은 회전으로 만든 {e} ◁ {e, r²} ◁ {e, r, r², r³} ◁ D₄ 를 부분정규열의 예로 든다. 예시 '이면체군 D₄의 두 조성열'의 첫째 열과 같은 열이다."
  - ref: macdonald-modern-algebra
    loc: "Solvable Groups (*), 소절 Composition Series, prop-solv-1, source/main.ptx:8682–8696"
    checked: original
    note: "출처의 명제는 정규부분군 N 과 몫군 G/N 의 조성인자의 목록을 이어 붙이면 G 의 목록이 된다고 진술한다. 이 항목 (4)의 (ii)가 이것을 개수로 적은 것이다."
  - ref: mathlib4-group-theory
    loc: "Mathlib/Order/JordanHolder.lean:455–459 (jordan_holder)"
    checked: original
    note: "출처는 군과 가군에 함께 쓸 수 있는 격자 위에서 같은 정리를 증명한다. 양 끝이 같은 두 조성열이 Equivalent 라는 꼴이다."
  - ref: chen-napkin
    loc: "Find all groups 장, (Optional) Simple groups and Jordan–Hölder 절, Theorem [Jordan–Hölder](번호 없음), tex/H113/sylow.tex:234–239"
    checked: original
    note: "출처는 인자가 순서를 빼면 같은 두 조성열을 'equivalent' 라 하고, 유한군의 조성열이 그런 뜻으로 하나뿐이라고 증명 없이 진술한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $G$에 [[composition-series|조성열]]이 있다고 하자. 부분정규열은 [[solvable-group|가해군]]의 것이고, 인자, 세분, 동치, 되풀이 없는 열은 [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 것이다. 단순군은 [[simple-group|단순군]], 동형 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. $C_0, \dots, C_\ell$이 $G$의 조성열이라 하자.

1. (조르당–횔더 정리) $G$의 모든 조성열은 $C_0, \dots, C_\ell$과 동치이다. 특히 $G$의 모든 조성열의 길이는 $\ell$이다.
2. (세분) $G$의 모든 부분정규열은 조성열인 세분을 갖는다. $H_0, \dots, H_m$이 $G$의 되풀이 없는 부분정규열이면 $m \le \ell$이고, $m = \ell$인 것은 정확히 $H_0, \dots, H_m$이 조성열일 때이다.
3. (정규부분군과 몫군) $N$이 $G$의 정규부분군이면 $N$과 $G/N$에 조성열이 있고, 두 조성열의 길이의 합은 $\ell$이다. 따라서 $N \ne G$이면 $N$의 조성열의 길이는 $\ell$보다 작다.
4. (조성인자) $S$가 단순군이라 하자. $C_i/C_{i-1} \cong S$인 $i \in \{1, \dots, \ell\}$의 개수는 $G$의 조성열을 어느 것으로 잡아도 같다. 이것을 $G$의 조성열에서 **$S$와 동형인 인자의 개수**라 하고, 이 수가 $1$ 이상이면 $S$를 $G$의 **조성인자**(composition factor)라 한다.
   - (i) $G \cong G'$이면 $G'$에도 조성열이 있고, 모든 단순군 $S$에 대하여 $S$와 동형인 인자의 개수는 $G$와 $G'$에서 같다.
   - (ii) $N$이 $G$의 정규부분군이면, $G$의 조성열에서 $S$와 동형인 인자의 개수는 $N$에서의 개수와 $G/N$에서의 개수의 합이다.
5. (세어서 짝짓기) $I$와 $J$가 [[finite-set|유한집합]]이고, 각 $i \in I$에 군 $A_i$, 각 $j \in J$에 군 $B_j$가 주어졌다고 하자. 모든 $i \in I$에서 $A_i \cong B_{\beta(i)}$인 전단사 $\beta : I \to J$가 있는 것은 정확히 모든 군 $S$에 대하여
   $$
   \begin{aligned}
   &|\{i \in I : A_i \cong S\}| \\
   &\quad = |\{j \in J : B_j \cong S\}|
   \end{aligned}
   $$
   일 때이다.
6. (조성인자가 같은 두 군) $G$와 $G'$이 조성열이 있는 군일 때, 모든 단순군 $S$에 대하여 $S$와 동형인 인자의 개수가 $G$와 $G'$에서 같으면 두 군의 **조성인자가 개수까지 같다**고 한다. 이것은 $G$의 어떤 조성열과 $G'$의 어떤 조성열이 동치라는 것과 같고, $G$의 모든 조성열이 $G'$의 모든 조성열과 동치라는 것과도 같다. 이때 두 군의 조성열의 길이는 같다.
:::

:::english
Let $G$ be a group with identity $e$ that has a composition series. Subnormal series are as in the entry on solvable groups; factors, refinement, equivalence and series without repetition are as in the entry on refinement and equivalence of subnormal series. Simple groups and isomorphism $\cong$ are as in the corresponding entries. Let $C_0, \dots, C_\ell$ be a composition series of $G$.

1. (Jordan–Hölder theorem) Every composition series of $G$ is equivalent to $C_0, \dots, C_\ell$. In particular every composition series of $G$ has length $\ell$.
2. (Refinement) Every subnormal series of $G$ has a refinement that is a composition series. If $H_0, \dots, H_m$ is a subnormal series of $G$ without repetition, then $m \le \ell$, and $m = \ell$ if and only if $H_0, \dots, H_m$ is a composition series.
3. (Normal subgroups and quotient groups) If $N$ is a normal subgroup of $G$, then $N$ and $G/N$ have composition series, and the sum of the lengths of these composition series is $\ell$. Hence if $N \ne G$, the length of a composition series of $N$ is less than $\ell$.
4. (Composition factors) Let $S$ be a simple group. The number of $i \in \{1, \dots, \ell\}$ with $C_i/C_{i-1} \cong S$ is the same for every choice of composition series of $G$. We call it the **number of factors isomorphic to $S$** in a composition series of $G$, and if it is at least $1$ we call $S$ a **composition factor** of $G$.
   - (i) If $G \cong G'$, then $G'$ also has a composition series, and for every simple group $S$ the numbers of factors isomorphic to $S$ are equal for $G$ and $G'$.
   - (ii) If $N$ is a normal subgroup of $G$, the number of factors isomorphic to $S$ in a composition series of $G$ is the sum of the numbers for $N$ and for $G/N$.
5. (Matching by counting) Let $I$ and $J$ be finite sets, and suppose that a group $A_i$ is given for each $i \in I$ and a group $B_j$ for each $j \in J$. There is a bijection $\beta : I \to J$ with $A_i \cong B_{\beta(i)}$ for all $i \in I$ if and only if $|\{i \in I : A_i \cong S\}| = |\{j \in J : B_j \cong S\}|$ for every group $S$.
6. (Two groups with the same composition factors) Let $G$ and $G'$ be groups that have composition series. If for every simple group $S$ the numbers of factors isomorphic to $S$ are equal for $G$ and $G'$, we say that the two groups have **the same composition factors, counted with number**. This is the same as saying that some composition series of $G$ is equivalent to some composition series of $G'$, and also the same as saying that every composition series of $G$ is equivalent to every composition series of $G'$. In this case the composition series of the two groups have the same length.
:::

## 직관

조성열은 군을 더 쪼갤 수 없는 층으로 나눈 것입니다. 나누는 방법은 여러 가지일 수 있습니다. 아래에서 어떤 부분군을 먼저 잡느냐에 따라 항도 달라지고 층의 순서도 달라집니다. 정리는 그래도 층의 목록은 달라지지 않는다고 말합니다.

증명의 뼈대는 짧습니다. 두 조성열을 [[schreier-refinement-theorem|슈라이어 세분 정리]]로 세분하면 동치인 두 열이 됩니다. 그런데 조성열은 되풀이 없이는 더 세분되지 않습니다. 따라서 세분하면서 생긴 것은 되풀이뿐이고, 되풀이를 빼면 처음의 두 조성열로 돌아갑니다. 되풀이를 빼도 동치는 남으므로 두 조성열이 동치입니다. 단순하다는 조건은 "더 세분되지 않는다"는 데 쓰입니다. 인자가 단순군이 아닌 열에서는 결론이 깨질 수 있습니다(아래 반례).

자연수의 소인수분해와 견주어 볼 만합니다. 단순군이 소수의 자리에, 조성열이 소인수분해의 자리에 있습니다. 다른 점도 있습니다. 소수의 목록은 곱하면 처음의 수를 되돌려 주지만, 조성인자의 목록에서는 처음의 군을 되찾지 못할 수 있습니다. 같은 층을 쌓는 방법이 여럿이기 때문입니다.

## 증명

:::idea
두 조성열의 동치인 세분에서 되풀이를 뺀다. [[composition-series|조성열]]의 (3)에 의해 남는 것은 처음의 조성열이다. (2)는 한쪽만 조성열일 때 같은 논법을 쓴 것이고, (3)은 (2)를 $\{e\}, N, G$에 쓴 것이다. (5)는 원소의 개수에 대한 귀납이다.
:::

:::hint
$P$가 조성열 $C$의 세분이면 $P^{\flat}$는 $C$의 되풀이 없는 세분입니다. 그러면 $P^{\flat}$는 무엇입니까?
:::

:::hint
(3)에서는 $\{e\}, N, G$를 조성열로 세분한 뒤 $N$에서 자르십시오. 조성열의 (5)의 (iii)이 잘린 두 토막이 무엇인지 말해 줍니다.
:::

:::proof
**(2)의 첫 문장.** $H$가 $G$의 부분정규열이라 하자. 슈라이어 세분 정리의 (2)에 의해 $H$의 세분 $P$와 $C$의 세분 $Q$로서 동치인 것이 있다. [[equivalent-subnormal-series|부분정규열의 세분과 동치]]의 (6)에 의해 $P^{\flat}$와 $Q^{\flat}$는 동치이다. $Q^{\flat}$는 $Q$와 항의 집합이 같으므로 $C$의 되풀이 없는 세분이고, 조성열의 (3)에 의해 $Q^{\flat} = C$이다. 따라서 $P^{\flat}$는 $C$와 동치이고, $P^{\flat}$의 인자는 모두 단순군과 동형이므로 조성열의 (1)에 의해 단순군이다. 곧 $P^{\flat}$는 조성열이고, $P$와 항의 집합이 같으므로 $H$의 세분이다. 정리하면 다음과 같다.

*모든 부분정규열 $H$는 $C$와 동치인 조성열 $P^{\flat}$를 세분으로 갖는다.*

**(1)** $H$가 조성열이라 하자. 방금 얻은 $P^{\flat}$는 $H$의 되풀이 없는 세분이므로 조성열의 (3)에 의해 $P^{\flat} = H$이다. 따라서 $H$는 $C$와 동치이고, 부분정규열의 세분과 동치의 (3)에 의해 길이가 같다.

**(2)의 나머지.** $H$에 되풀이가 없다고 하자. $P^{\flat}$는 $H$의 되풀이 없는 세분이고 길이가 $\ell$이므로, 부분정규열의 세분과 동치의 (4)에 의해 $m \le \ell$이고, $m = \ell$이면 $H = P^{\flat}$가 조성열이다. 거꾸로 $H$가 조성열이면 (1)에 의해 $m = \ell$이다.

**(3)** $\{e\}, N, G$는 $G$의 부분정규열이다. (2)에 의해 이것의 세분인 조성열 $H_0, \dots, H_\ell$이 있고, 그 길이는 (1)에 의해 $\ell$이다. $H_k = N$인 $k$를 잡으면 조성열의 (5)의 (iii)에 의해 $N$에 길이 $k$인 조성열이, $G/N$에 길이 $\ell - k$인 조성열이 있다. (1)을 $N$과 $G/N$에 쓰면 두 군의 조성열의 길이는 언제나 $k$와 $\ell - k$이다. $N \ne G$이면 $G/N$의 원소는 하나가 아니므로 조성열의 (2)에 의해 $\ell - k \ge 1$이다.

**(4)** $H$가 $G$의 조성열이고 $\beta$가 $C$와 $H$의 동치를 주는 전단사라 하자. $C_i/C_{i-1} \cong H_{\beta(i)}/H_{\beta(i)-1}$이므로 군의 동형의 추이에 의해 $C_i/C_{i-1} \cong S$인 것은 정확히 $H_{\beta(i)}/H_{\beta(i)-1} \cong S$일 때이다. 따라서 $\beta$는 $S$와 동형인 인자의 번호의 집합 사이의 전단사를 주고, 두 집합의 원소의 개수가 같다.

*(i).* $\varphi : G \to G'$이 동형사상이면 조성열의 (1)에 의해 $\varphi(C_0), \dots, \varphi(C_\ell)$은 $G'$의 조성열이고, 부분정규열의 세분과 동치의 (9)에 의해 $i$번째 인자끼리 동형이다.

*(ii).* (3)의 $H_0, \dots, H_\ell$과 $k$를 잡는다. $1 \le i \le k$인 $i$에서의 인자는 $N$의 조성열의 인자이고, $k + 1 \le i \le \ell$인 $i$에서의 인자는 $G/N$의 조성열의 인자와 차례로 동형이다. $\{1, \dots, \ell\}$이 두 부분으로 나뉘므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 개수는 합이 된다.

**(5)** 전단사 $\beta$가 있으면 (4)에서처럼 $\beta$가 두 집합 사이의 전단사를 주므로 개수가 같다. 거꾸로는 $|I|$에 대한 귀납으로 보인다. $|I| = 0$이라 하자. $j \in J$가 있으면 $S = B_j$에서 왼쪽은 $0$이고 오른쪽은 $1$ 이상이어서 모순이다. 따라서 $J = \emptyset$이고 빈 함수가 $\beta$이다.

$|I| \ge 1$이라 하고 $a \in I$를 하나 잡는다. $S = A_a$에서 왼쪽이 $1$ 이상이므로 $B_b \cong A_a$인 $b \in J$가 있다. $I_1 = I - \{a\}$, $J_1 = J - \{b\}$로 둔다. $S \cong A_a$인 군 $S$에서는 두 개수가 모두 $1$씩 줄고, 다른 군 $S$에서는 두 개수가 그대로이므로([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)) $I_1$과 $J_1$에서도 가정이 성립한다. $|I_1| = |I| - 1$이므로 귀납 가정에 의해 전단사 $\beta_1 : I_1 \to J_1$이 있고, $\beta_1$에 $\beta(a) = b$를 더한 것이 구하는 전단사이다.

**(6)** $H$와 $H'$이 각각 $G$와 $G'$의 조성열이고 길이가 $\ell$과 $\ell'$이라 하자. $S$가 단순군이 아니면 조성열의 (1)에 의해 $S$와 동형인 인자는 $H$에도 $H'$에도 없으므로 두 개수는 모두 $0$이다. 따라서 조성인자가 개수까지 같다는 것은, $I = \{1, \dots, \ell\}$, $J = \{1, \dots, \ell'\}$과 $H$, $H'$의 인자에 대하여 (5)의 개수의 조건이 모든 군 $S$에서 성립한다는 것과 같다. (5)에 의해 이것은 $H$와 $H'$이 동치라는 것과 같다. 처음의 조건은 $H$와 $H'$을 어떻게 잡느냐와 관계없으므로, 어떤 두 조성열이 동치인 것과 모든 두 조성열이 동치인 것은 같은 말이다. 동치이면 $\ell = \ell'$이다.
:::

## 예시와 반례

:::example[이면체군 D₄의 두 조성열]
[[subgroups-of-dihedral-group|이면체군]] $D_4$에서 $\{e\}, \{e, r^2\}, \langle r \rangle, D_4$와 $\{e\}, \{e, s\}, \{e, r^2, s, r^2 s\}, D_4$는 둘 다 조성열입니다. 가운데 항은 하나도 겹치지 않지만 길이는 모두 $3$이고, 인자는 모두 원소가 $2$개인 군입니다. 원소가 $2$개인 군은 서로 동형이므로 어떤 전단사로 짝지어도 됩니다.
:::

:::example[길이의 상한으로 쓰기]
(2)는 되풀이 없는 부분정규열의 길이를 묶습니다. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)과 [[alternating-group|교대군]]의 (2)에 의해 $A_5$는 단순군이고 $S_5/A_5$는 원소가 $2$개이므로 $\{i\}, A_5, S_5$는 조성열입니다. 그 길이가 $2$이므로, $S_5$의 되풀이 없는 부분정규열은 길이가 $2$를 넘지 않습니다. 예컨대 $U_1 = \{i, (1\ 2)\}$, $U_2 = \{i, (1\ 2), (3\ 4), (1\ 2)(3\ 4)\}$로 만든 부분군의 열 $\{i\}, U_1, U_2, S_5$는 길이가 $3$이고 되풀이가 없으므로, 켤레를 계산해 보지 않아도 부분정규열이 아님을 알 수 있습니다.
:::

:::counterexample[인자가 단순군이 아닌 열의 길이와 인자]
$(\mathbb{Z}_{12}, +)$에서 원소가 $d$개인 하나뿐인 부분군을 $E_d$로 쓰겠습니다([[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)). $E_1, E_4, E_{12}$와 $E_1, E_2, E_{12}$는 길이가 같은 되풀이 없는 부분정규열이지만, 인자의 원소는 앞의 것이 $4$개와 $3$개, 뒤의 것이 $2$개와 $6$개여서 동치가 아닙니다. $E_1, E_{12}$는 길이도 다릅니다. 정리는 조성열끼리만 견줍니다.
:::

## 확인 질문

:::check[$G$에 길이 $2$인 조성열이 있고 $N$이 $\{e\}$도 $G$도 아닌 정규부분군이면 $N$과 $G/N$은 어떤 군인가?]
둘 다 단순군입니다. (3)에 의해 두 군의 조성열의 길이의 합은 $2$이고, 두 군의 원소는 모두 하나가 아니므로 조성열의 (2)에 의해 각각 $1$ 이상입니다. 따라서 둘 다 $1$이고, 길이 $1$인 조성열이 있는 군은 단순군입니다.
:::

:::check[$G$가 단순군이면 $G$의 조성인자는 무엇인가?]
$\{e\}, G$가 조성열이고 인자는 $G/\{e\} \cong G$입니다. 따라서 $G$와 동형인 인자의 개수는 $1$이고, $G$와 동형이 아닌 단순군과 동형인 인자는 없습니다.
:::
