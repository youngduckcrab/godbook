---
title: 대칭을 빼고 색칠 세기
title_en: Counting Colorings up to Symmetry
aliases: [대칭인 색칠을 하나로 세기, 목걸이의 개수, 팔찌의 개수, 회전을 무시한 색칠의 개수, counting colorings by orbits, necklaces, bracelets, necklace counting]
kind: proposition
field: group-theory
msc: ["05E18", "05A15", "20B05"]
level: undergrad
summary: 군이 유한집합에 작용할 때 대칭으로 옮겨지는 색칠을 하나로 세는 방법을 다룬다. 한 원소가 고정하는 색칠의 개수는 색의 개수를 궤도의 개수만큼 거듭제곱한 것이고, 번사이드 보조정리로 이것을 평균하면 된다. 목걸이와 팔찌의 개수를 오일러 피 함수로 나타내고, 페르마의 소정리의 다른 증명을 얻는다.
requires: [group, group-action, group-action-examples, orbit-of-an-action, stabilizer-and-fixed-points, burnside-orbit-counting, number-groups, integers-modulo-n, number-of-functions, number-of-elements-is-unique, prime-power-divisors, transposition-changes-orbit-count, orbits-of-a-permutation, symmetric-group, partition, partition-into-equal-blocks, sum-over-a-finite-set, divisor-pairs, euler-phi-function, sum-of-euler-phi-over-divisors, order-of-an-element, order-divides-group-order, order-of-cyclic-subgroup, order-of-a-power, subgroups-of-finite-cyclic-group, dihedral-group, congruence-modulo-n, divisibility, fermats-little-theorem, prime-number]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "14장 Group Actions, 14.3 Burnside’s Counting Theorem, A Geometric Example (p.174–175), Proposition 14.21, Example 14.22, Example 14.23 (p.175); 14.5 Exercises, 연습문제 8, 15 (p.179), 19 (p.180); 부록 B Hints and Answers, 14.5.8, 14.5.15 (p.328)"
    checked: original
    note: "출처 Proposition 14.21 은 X 위의 치환군이 색칠 전체의 집합에 작용하고, 치환 σ 가 고정하는 색칠의 개수가 |Y| 를 σ 의 순환의 개수만큼 거듭제곱한 것이라고 한다. (1)이 이것이고, 이 항목은 순환의 개수 대신 궤도의 개수(고정점의 궤도도 센다)로 적었다. 예시 '정사각형의 꼭짓점을 세 가지 색으로 칠하기' 는 연습문제 8 과 같은 문제이고, 부록 B 의 답 21 은 뒤집는 것까지 같게 본 셈이다. 연습문제 15 는 정육각형의 꼭짓점을 두 색으로 칠해 대칭까지 같게 보는 것으로 예시 '구슬 여섯 개와 두 가지 색' 의 팔찌 쪽과 같으며 부록 B 의 답은 13 이다. Example 14.23 은 네 색의 정사각형이고, 연습문제 19 는 띠 열두 개를 네 색으로 칠하는 줄무늬 넥타이의 개수를 묻는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "6장 Pólya–Redfield Counting, 6.2 Burnside’s Theorem (p.140–146), 정오각형의 예 (p.143), Example 6.2.6 (p.144), Corollary 6.2.8 (p.145)"
    checked: original
    note: "출처 Corollary 6.2.8 이 (2)이다. 출처 6.2절은 정오각형의 k 가지 색칠을 이면체군으로 세어 다항식 (k⁵ + 5k³ + 4k)/10 을, Example 6.2.6 은 정사각형에서 (k⁴ + 2k³ + 3k² + 2k)/8 을 얻는다. (4)에서 n = 5, n = 4 로 둔 것과 같다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Pólya's Theorem 절, source/s_polya_polya.ptx:11–40, 91–94, 97–113; Applications of Pólya's Enumeration Formula 절, source/s_polya_apps.ptx:47–65; Pólya's Enumeration Theorem 장의 연습문제, source/s_polya_exercises.ptx:44–73, 79–83"
    checked: original
    note: "출처 s_polya_polya.ptx 는 순환의 개수로 고정되는 색칠을 세고, 정사각형의 두 색 색칠 6 가지를 얻으며, 구슬 500 개의 목걸이를 이면체군으로 센다. 이 항목이 팔찌라 부르는 것이다. 91–94줄은 세 색의 정사각형 색칠을 색의 개수별로 적으며, 계수를 모두 더하면 예시 '정사각형의 꼭짓점을 세 가지 색으로 칠하기'의 21 이다. s_polya_apps.ptx 는 벤젠 고리를 위해 정육각형의 이면체군의 원소마다 순환 분해를 적는다. 예시 '구슬 여섯 개와 두 가지 색' 의 팔찌를 세는 군이 이것이다. s_polya_exercises.ptx 의 오각형 문제는 두 색의 정오각형을 이면체군으로 세고, 일곱 음의 음계 문제는 음의 부분집합을 옮김으로 같게 보고 크기별로 세는 것이다. 확인 질문 '구슬 일곱 개를 두 가지 색으로 만드는 목걸이는 몇 가지인가?' 는 그 개수를 공집합까지 모두 더한 것과 같다."
  - ref: chen-napkin
    loc: "Group actions overkill AIME problems 장, Burnside's lemma 절, Exercise [MathCounts Chapter Target Round], tex/H113/action.tex:177–182; 장 끝의 문제, Problem [PUMaC 2009 C8], tex/H113/action.tex:284–294"
    checked: original
    note: "앞의 연습문제는 일곱 칸의 원판을 두 색으로 칠해 돌려서 겹치는 것을 같게 보는 개수를 묻고 답 20 을 적는다. 확인 질문 '구슬 일곱 개를 두 가지 색으로 만드는 목걸이는 몇 가지인가?'와 같은 셈이다. 뒤의 문제는 구슬 일곱 개를 세 색으로 만드는 팔찌의 개수이고 답은 198 이다. (4)에서 n = 7, k = 3 으로 둔 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한군이고 $Y$가 유한집합이며 $G$가 $Y$에 작용한다고 하자. $C$는 원소가 $k \ge 1$개인 유한집합이고, $C$의 원소를 **색**, 함수 $f : Y \to C$를 $Y$의 **색칠**이라 한다. 여기서는 이웃한 자리의 색이 달라야 한다는 조건을 두지 않는다. 작용과 그것이 정하는 준동형 $\theta : G \to S_Y$는 [[group-action|군의 작용]], 함수 전체의 집합 $C^Y$는 [[number-of-functions|함수의 개수]], 고정점은 [[stabilizer-and-fixed-points|안정자와 고정점]], 치환 $\sigma$의 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], 작용의 궤도의 개수는 [[burnside-orbit-counting|번사이드 보조정리]]의 것이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\sum_{d \mid n}$은 [[divisor-pairs|약수 위의 합]], $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]], 군 $(\mathbb{Z}_n, +)$는 [[number-groups|수로 이루어진 군]], $D_n$은 [[dihedral-group|이면체군]]의 것이다.

$g \in G$와 $f \in C^Y$에 대하여 $g \cdot f \in C^Y$를 모든 $y \in Y$에서
$$
(g \cdot f)(y) = f(g^{-1} \cdot y)
$$
로 정하고, $c(g) = |\operatorname{Orb}(\theta(g))|$로 쓴다. 곧 $c(g)$는 $Y$에서 $\theta(g)$의 궤도의 개수이고, 고정점의 궤도도 하나로 센다.

다음이 성립한다.

1. (고정되는 색칠) 이것은 $G$의 $C^Y$ 위의 작용이다. $g$가 $f$를 고정하는 것은 정확히 $f$가 $\theta(g)$의 궤도마다 상수일 때이고, $g$가 고정하는 색칠은 $k^{c(g)}$개이다.
2. (대칭을 뺀 색칠의 개수) $C^Y$ 위의 이 작용의 궤도의 개수를 $m$이라 하면
   $$
   |G| \cdot m = \sum_{g \in G} k^{c(g)}
   $$
   이다.
3. (목걸이) $n$이 자연수이고 $(\mathbb{Z}_n, +)$가 $Y = \mathbb{Z}_n$에 $a \cdot y = a + y$로 작용한다고 하자. 이때 $C^{\mathbb{Z}_n}$의 궤도를 $k$가지 색의 구슬 $n$개로 만든 **목걸이**(necklace)라 한다. 목걸이의 개수를 $m$이라 하면
   $$
   n \cdot m = \sum_{d \mid n} \varphi(d)\, k^{n/d}
   $$
   이다. 특히 $n$이 소수 $p$이면 $p \cdot m = k^p + (p - 1)k$이고 $p \mid k^p - k$이다.
4. (팔찌) $n \ge 3$이고 $D_n$이 $Y = \mathbb{Z}_n$에 $\sigma \cdot y = \sigma(y)$로 작용한다고 하자. 이때 $C^{\mathbb{Z}_n}$의 궤도를 $k$가지 색의 구슬 $n$개로 만든 **팔찌**(bracelet)라 한다. 팔찌의 개수를 $m$이라 하자. $n = 2h + 1$인 정수 $h$가 있으면
   $$
   \begin{aligned}
   2n \cdot m &= \sum_{d \mid n} \varphi(d)\, k^{n/d} \\
   &\quad + n\,k^{h+1}
   \end{aligned}
   $$
   이고, $n = 2h$인 정수 $h$가 있으면
   $$
   \begin{aligned}
   2n \cdot m &= \sum_{d \mid n} \varphi(d)\, k^{n/d} \\
   &\quad + h\,k^{h+1} + h\,k^h
   \end{aligned}
   $$
   이다.

(3)의 $p \mid k^p - k$는 자연수 $k$에 대한 [[fermats-little-theorem|페르마의 소정리]]의 (2)와 같은 진술이고, 여기서 얻는 것은 그 다른 증명이다.
:::

:::english
Let $G$ be a finite group acting on a finite set $Y$. Let $C$ be a finite set with $k \ge 1$ elements; the elements of $C$ are called **colors** and a function $f : Y \to C$ is called a **coloring** of $Y$. No condition that neighboring places have different colors is imposed here. Actions and the homomorphism $\theta : G \to S_Y$ they determine, the set $C^Y$ of all functions, fixed points, the set $\operatorname{Orb}(\sigma)$ of orbits of a permutation $\sigma$, the number of orbits of an action, Euler's function $\varphi$, sums $\sum_{d \mid n}$ over divisors, $\mathbb{Z}_n$ and the group $(\mathbb{Z}_n, +)$, and the dihedral group $D_n$ are those of the corresponding entries.

For $g \in G$ and $f \in C^Y$ define $g \cdot f \in C^Y$ by
$$
(g \cdot f)(y) = f(g^{-1} \cdot y)
$$
for all $y \in Y$, and write $c(g) = |\operatorname{Orb}(\theta(g))|$. Thus $c(g)$ is the number of orbits of $\theta(g)$ in $Y$, where the orbit of a fixed point also counts as one.

The following hold.

1. (Fixed colorings) This is an action of $G$ on $C^Y$. An element $g$ fixes $f$ if and only if $f$ is constant on each orbit of $\theta(g)$, and $g$ fixes exactly $k^{c(g)}$ colorings.
2. (Number of colorings up to symmetry) If $m$ is the number of orbits of this action on $C^Y$, then
   $$
   |G| \cdot m = \sum_{g \in G} k^{c(g)}.
   $$
3. (Necklaces) Let $n$ be a natural number and let $(\mathbb{Z}_n, +)$ act on $Y = \mathbb{Z}_n$ by $a \cdot y = a + y$. The orbits in $C^{\mathbb{Z}_n}$ are called **necklaces** of $n$ beads in $k$ colors. If $m$ is the number of necklaces, then
   $$
   n \cdot m = \sum_{d \mid n} \varphi(d)\, k^{n/d}.
   $$
   In particular, if $n$ is a prime $p$, then $p \cdot m = k^p + (p - 1)k$ and $p \mid k^p - k$.
4. (Bracelets) Let $n \ge 3$ and let $D_n$ act on $Y = \mathbb{Z}_n$ by $\sigma \cdot y = \sigma(y)$. The orbits in $C^{\mathbb{Z}_n}$ are called **bracelets** of $n$ beads in $k$ colors. Let $m$ be the number of bracelets. If $n = 2h + 1$ for an integer $h$, then
   $$
   \begin{aligned}
   2n \cdot m &= \sum_{d \mid n} \varphi(d)\, k^{n/d} \\
   &\quad + n\,k^{h+1},
   \end{aligned}
   $$
   and if $n = 2h$ for an integer $h$, then
   $$
   \begin{aligned}
   2n \cdot m &= \sum_{d \mid n} \varphi(d)\, k^{n/d} \\
   &\quad + h\,k^{h+1} + h\,k^h.
   \end{aligned}
   $$

The divisibility $p \mid k^p - k$ in (3) is the same statement as (2) of the entry on Fermat's little theorem for a natural number $k$; what is obtained here is another proof of it.
:::

## 직관

구슬 $n$개를 둥글게 꿴 목걸이를 생각해 봅시다. 자리마다 색을 정하는 방법은 $k^n$가지이지만, 돌려서 겹치는 것은 같은 목걸이로 보아야 합니다. $k^n$을 $n$으로 나누면 될 것 같지만 그렇지 않습니다. 모든 구슬이 같은 색인 목걸이는 돌려도 그대로여서 $n$번이 아니라 한 번만 세어졌기 때문입니다. 색칠마다 겹치는 횟수가 달라서 생기는 이 어려움을 [[burnside-orbit-counting|번사이드 보조정리]]가 한꺼번에 해결합니다.

필요한 것은 대칭 하나가 그대로 두는 색칠의 개수뿐입니다. $g$로 옮겨도 같은 색칠이려면 $g$가 옮기는 자리끼리는 색이 같아야 합니다. 그래서 $g$로 이어진 자리들의 묶음마다 색을 하나씩 정하면 되고, 묶음이 $c(g)$개이면 $k^{c(g)}$가지입니다((1)).

목걸이에서는 $d$번 되풀이해야 처음으로 돌아오는 회전이 $\varphi(d)$개 있고, 그 회전은 자리를 $d$개씩 $n/d$묶음으로 나눕니다((3)). 팔찌는 뒤집는 것까지 허락한 목걸이입니다. 뒤집기는 자리를 둘씩 짝짓고 한두 자리만 그대로 두거나 아무 자리도 그대로 두지 않습니다((4)). 자리의 개수가 홀수이면 모든 뒤집기가 정확히 한 자리를 그대로 두고, 짝수이면 두 자리를 그대로 두는 것과 하나도 그대로 두지 않는 것이 반반입니다.

## 증명

:::idea
(1)은 고정되는 색칠과 함수 $\operatorname{Orb}(\theta(g)) \to C$를 짝짓습니다. (2)는 [[burnside-orbit-counting|번사이드 보조정리]]의 (1)입니다. (3)은 군 $\mathbb{Z}_n$의 원소를 위수로 묶고, (4)는 반사가 고정하는 자리의 개수를 셉니다.
:::

:::hint
(4)에서 반사 $r^js$의 궤도는 원소가 하나이거나 둘입니다. 고정하는 자리가 $t$개이면 궤도의 개수 $c$는 $2c = n + t$를 만족합니다.
:::

:::proof
**(1)** 모든 $y$에서 $(e \cdot f)(y) = f(e \cdot y) = f(y)$이고, $g, h \in G$이면
$$
\begin{aligned}
\bigl(g \cdot (h \cdot f)\bigr)(y) &= (h \cdot f)(g^{-1} \cdot y) \\
&= f\bigl(h^{-1} \cdot (g^{-1} \cdot y)\bigr) \\
&= f\bigl((gh)^{-1} \cdot y\bigr) \\
&= \bigl((gh) \cdot f\bigr)(y)
\end{aligned}
$$
이므로 작용이다.

$\sigma = \theta(g)$라 하자. $g \cdot f = f$인 것은 모든 $y \in Y$에서 $f(\sigma^{-1}(y)) = f(y)$인 것이고, $\sigma$가 전단사이므로 모든 $z \in Y$에서 $f(z) = f(\sigma(z))$인 것과 같다. 이것이 성립하면 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)에 의해 $\sigma$의 궤도 $O_\sigma(z) = \{\sigma^i(z) : i \ge 0\}$ 위에서 $f$는 상수이다. 거꾸로 $f$가 궤도마다 상수이면 $z$와 $\sigma(z)$가 같은 궤도에 있으므로 $f(z) = f(\sigma(z))$이다.

함수 $q : \operatorname{Orb}(\sigma) \to C$에 $z$에서의 값이 $q(O_\sigma(z))$인 색칠을 대응시키자. 이 색칠은 궤도마다 상수이다. 궤도는 공집합이 아니므로 서로 다른 $q$에는 서로 다른 색칠이 대응하고, 궤도마다 상수인 색칠은 궤도에서의 값으로 $q$를 정하면 얻어진다. 따라서 $g$가 고정하는 색칠의 개수는 [[number-of-functions|함수의 개수]]의 (3)에 의해 $|C|^{|\operatorname{Orb}(\sigma)|} = k^{c(g)}$이다.

**(2)** $C^Y$는 유한집합이므로 [[burnside-orbit-counting|번사이드 보조정리]]의 (1)을 이 작용에 쓰고 (1)을 넣으면 된다.

**(3)** 이 작용은 [[group-action-examples|군의 작용의 예]]의 (3)의 왼쪽 곱 작용이다. $a \in \mathbb{Z}_n$의 위수를 $d$라 하자. $d \mid n$이다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)). $\theta(a)$는 $y$를 $a + y$로 보내므로 $\theta(a)^i(y) = i \cdot a + y$이고, $i \cdot a + y = j \cdot a + y$인 것은 $i \cdot a = j \cdot a$인 것과 같다. 따라서 $y$의 궤도는 $i \cdot a$에 $i \cdot a + y$를 대응시켜 $\langle a \rangle$와 일대일로 대응하고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 원소를 $d$개 갖는다. 궤도들은 $\mathbb{Z}_n$의 분할이므로([[orbits-of-a-permutation|치환의 궤도]]의 (2)) [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)에 의해 $n = c(a) \cdot d$, 곧 $c(a) = n/d$이다.

$d$가 $n$의 양의 약수일 때 위수가 $d$인 원소의 개수를 센다. $\mathbb{Z}_n$은 $[1]$이 생성하는 순환군이므로([[order-of-an-element|원소의 위수]]의 (7)과 순환 부분군의 크기의 (4)) [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (1), (2)에 의해 원소가 $d$개인 부분군 $H_d$가 하나뿐이고 $H_d = \langle b \rangle$인 $b$가 있다. $a$의 위수가 $d$이면 $\langle a \rangle$는 원소가 $d$개이므로 $\langle a \rangle = H_d$이고, 거꾸로 $\langle a \rangle = H_d$이면 $a$의 위수는 $d$이다. $b$의 위수가 $d$이므로 $H_d$의 원소는 $1 \le i \le d$인 정수 $i$에 대한 서로 다른 $i \cdot b$이고(원소의 위수의 (3)), [[order-of-a-power|거듭제곱의 위수]]의 (6)에 의해 $\langle i \cdot b \rangle = H_d$인 것은 정확히 $\gcd(i, d) = 1$일 때이다. 따라서 위수가 $d$인 원소는 $\varphi(d)$개이다.

(2)의 합을 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 원소의 위수로 묶고 같은 항목의 (4)의 (iv)를 쓰면
$$
n \cdot m = \sum_{a \in \mathbb{Z}_n} k^{c(a)} = \sum_{d \mid n} \varphi(d)\,k^{n/d}
$$
이다. $n = p$가 소수이면 $p$의 양의 약수는 $1$과 $p$이고([[divisor-pairs|약수의 쌍]]의 (1)의 (ii)) $\varphi(1) = 1$, $\varphi(p) = p - 1$이므로([[euler-phi-function|오일러 피 함수]]의 (3), (4)) $p \cdot m = k^p + (p - 1)k$이다. 따라서 $k^p - k = p(m - k)$이고 $m - k$는 정수이다.

**(4)** $D_n$의 원소는 회전 $r^j$와 반사 $r^js$($0 \le j \le n - 1$)의 $2n$개이다([[dihedral-group|이면체군]]의 (4)). 같은 항목의 (2)에 의해 모든 정수 $c$에서 $r^j([c]) = [c + j]$이고 $(r^js)([c]) = [j - c]$이다. 회전 $r^j$는 (3)의 $\theta([j])$와 같은 치환이고 $0 \le j \le n - 1$에서 $[j]$는 $\mathbb{Z}_n$의 원소를 한 번씩 지나므로, 회전들에 대한 $k^{c(g)}$의 합은 (3)에서 구한 $\sum_{d \mid n} \varphi(d)\,k^{n/d}$이다.

$\sigma = r^js$라 하고 $\sigma$의 고정점의 개수를 $t$라 하자. $\sigma^2$은 항등치환이므로(이면체군의 (5)) $\sigma$의 궤도는 $\{y, \sigma(y)\}$ 꼴이고, 원소가 하나인 궤도는 $t$개, 나머지 $c(\sigma) - t$개의 궤도는 원소가 둘이다. 따라서 $n = t + 2(c(\sigma) - t)$, 곧 $2c(\sigma) = n + t$이다. $[c]$가 고정점인 것은 정확히 $[j - c] = [c]$, 곧 $2c \equiv j \pmod n$일 때이다.

$n = 2h + 1$이라 하자. $2(h + 1) = n + 1 \equiv 1 \pmod n$이므로, $2c \equiv j$이면 양변에 $h + 1$을 곱해 $c \equiv (h + 1)j$이고, 거꾸로 $c \equiv (h + 1)j$이면 $2c \equiv j$이다. 따라서 $t = 1$이고 $2c(\sigma) = 2h + 2$에서 $c(\sigma) = h + 1$이다. 반사는 $n$개이므로 반사들에 대한 합은 $n\,k^{h+1}$이다.

$n = 2h$라 하자. $2c \equiv j \pmod{2h}$이면 $2h \mid 2c - j$이므로 $j$는 짝수이다. 따라서 $j$가 홀수이면 $t = 0$이고 $c(\sigma) = h$이다. $j = 2i$이면 $2c \equiv 2i \pmod{2h}$인 것은 정확히 $c \equiv i \pmod h$일 때이고, 이런 $[c]$는 $[i]$와 $[i + h]$의 둘이다($n \nmid h$이므로 서로 다르다). 따라서 $t = 2$이고 $c(\sigma) = h + 1$이다. $0 \le j \le 2h - 1$인 정수 $j$ 가운데 짝수와 홀수는 $h$개씩이므로 반사들에 대한 합은 $h\,k^{h+1} + h\,k^h$이다.

두 경우 모두 유한집합 위의 합의 (5)의 (i)로 회전과 반사의 합을 더하고 (2)에 $|D_n| = 2n$을 넣으면 된다.
:::

## 예시와 반례

:::example[구슬 여섯 개와 두 가지 색]
$n = 6$, $k = 2$이면 $6$의 양의 약수는 $1, 2, 3, 6$이고 $\varphi$의 값은 차례로 $1, 1, 2, 2$입니다. (3)에 의해
$$
\begin{aligned}
6m &= 2^6 + 2^3 + 2 \cdot 2^2 + 2 \cdot 2 \\
&= 64 + 8 + 8 + 4 = 84
\end{aligned}
$$
이므로 목걸이는 $14$가지입니다. 뒤집는 것까지 허락하면 $h = 3$이므로 (4)에 의해 $12m = 84 + 3 \cdot 2^4 + 3 \cdot 2^3 = 156$이고 팔찌는 $13$가지입니다. 하나가 줄어드는 것은 뒤집어야만 겹치는 목걸이가 한 쌍 있다는 뜻입니다. 자리의 차례로 검은 구슬을 $1$, 흰 구슬을 $0$으로 적으면 $110100$과 $110010$이 그 쌍입니다.
:::

:::example[정사각형의 꼭짓점을 세 가지 색으로 칠하기]
정사각형의 네 꼭짓점을 $\mathbb{Z}_4$로 보면 회전만 같게 볼 때 $4m = 3^4 + 3^2 + 2 \cdot 3 = 96$에서 $24$가지이고, 뒤집는 것까지 같게 보면 $8m = 96 + 2 \cdot 3^3 + 2 \cdot 3^2 = 168$에서 $21$가지입니다. 뒤집기 가운데 대각선을 축으로 하는 둘은 꼭짓점 둘을 그대로 두고, 마주 보는 변의 중점을 지나는 축에 관한 둘은 꼭짓점을 하나도 그대로 두지 않습니다.
:::

:::counterexample[색칠의 개수를 군의 원소의 개수로 나누기]
대칭이 $|G|$개이면 색칠의 개수 $k^{|Y|}$를 $|G|$로 나누면 될 것 같지만, 그러려면 모든 궤도의 원소가 $|G|$개이어야 합니다. 구슬 $4$개를 두 가지 색으로 꿰면 $2^4 = 16$이고 $16$을 $4$로 나누면 $4$이지만, 목걸이는 $4m = 16 + 4 + 2 \cdot 2 = 24$에서 $6$가지입니다. $0000$, $1111$의 궤도는 원소가 하나, $0101$의 궤도는 원소가 둘이기 때문입니다.
:::

## 확인 질문

:::check[구슬 일곱 개를 두 가지 색으로 만드는 목걸이는 몇 가지인가?]
$20$가지입니다. $7$은 소수이므로 (3)에 의해 $7m = 2^7 + 6 \cdot 2 = 140$입니다. 이 가운데 한 가지 색만 쓴 것이 둘이고, 나머지 $126$개의 색칠은 원소가 $7$개인 궤도 $18$개로 나뉩니다.
:::

:::check[색이 한 가지뿐이면 (3)과 (4)는 무엇을 말하는가?]
색칠이 하나뿐이므로 목걸이도 팔찌도 $1$가지입니다. (3)은 $n = \sum_{d \mid n} \varphi(d)$가 되고, 이것은 [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (2)입니다. (4)의 두 식은 $2n = n + n$과 $2n = n + h + h$가 되어 맞습니다.
:::
