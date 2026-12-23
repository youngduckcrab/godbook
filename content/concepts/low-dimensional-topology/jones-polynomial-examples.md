---
title: 존스 다항식의 계산
title_en: Computing Jones Polynomials
aliases: [존스 다항식의 예, 8자 매듭의 존스 다항식, 화이트헤드 연환, 보로메오 연환, Whitehead link, Borromean rings, Jones polynomial of the figure-eight knot]
kind: proposition
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 스켕 관계로 존스 다항식을 계산한다. 부호가 모두 양인 교대 꼬기의 무한한 열은 어느 둘도 동치가 아니다. 8자 매듭의 값은 거울상과 같고, 화이트헤드 연환과 보로메오 연환은 연결수가 모두 영이지만 원들로 떼어 놓을 수 없다.
requires: [set, function, mathematical-induction, integers-modulo-n, finite-products-in-a-commutative-ring, finite-sums-in-a-ring, laurent-polynomial-ring, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, linking-number, disjoint-union-of-diagrams, unoriented-diagram-and-smoothing, kauffman-bracket, jones-polynomial, skein-relation, jones-polynomial-properties]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Theorem V.3.18 (b), p. 50"
    checked: original
    note: "출처는 (2, k) 토러스 연환의 존스 다항식을 t 로 적은 식으로 준다. n = k 로 두고 괄호 안의 부호를 밖으로 옮기면 (1)의 식을 t 로 적은 것과 같다. 이 항목은 식을 스켕 관계의 귀납으로 증명한다."
  - ref: kauffman-knot-diagrammatics
    loc: "9절, pp. 86–87 (Figure 60)"
    checked: original
    note: "출처는 교차점 바꾸기 식으로 세잎매듭의 값을 계산하고 거울상과 가른다. (1)의 n = 3 인 경우의 값과 같다."
  - ref: przytycki-trieste-look
    loc: "1.5절, Exercise 1.6 과 각주 6, p. 10"
    checked: original
    note: "출처는 8자 매듭이 거울상과 같다는 것을 리스팅이 1849년에 알아보았다고 적는다. 반례 '거울상과 가르지 못하는 8자 매듭'의 F 가 그 매듭의 다이어그램이다. Exercise 1.6 은 세잎매듭과 8자 매듭을 세 색 칠하기의 수로 가르게 한다. (3)은 같은 두 매듭을 존스 다항식으로 가른다."
  - ref: przytycki-3-coloring
    loc: "각주 6, p. 8"
    checked: original
    note: "출처는 보로메오 연환이 3-움직임으로 자명한 연환이 되지 않는다는 것을 다른 논문을 가리키며 적는다. (5)는 보로메오 연환이 교차점 없는 원 셋과 동치가 아니라는 것을 존스 다항식으로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
코드, 동형, $\bigcirc$는 [[link-diagram|연환 다이어그램]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 연결수는 [[linking-number|두 성분의 연결수]], $\mathsf{Jo}_D$는 [[jones-polynomial|존스 다항식]]의 것이고 $\delta = -A^2 - A^{-2}$이다.

**다이어그램 $T_n$.** 정수 $n \ge 1$에 대하여 $T_n = (\{1, \dots, n\}, \varepsilon, \nu, 0)$을 다음과 같이 정한다. 모든 $i$에서 $\varepsilon_i = 1$이고, $1 \le i < n$이면 $\nu(i_o) = (i + 1)_u$, $\nu(i_u) = (i + 1)_o$이며, $\nu(n_o) = 1_u$, $\nu(n_u) = 1_o$이다. $T_1$은 O1+ U1+, $T_2$는 호프 연환 (O1+ U2+)(O2+ U1+), $T_3$은 [[link-diagram-examples|오른손 세잎매듭]] O1+ U2+ O3+ U1+ O2+ U3+의 다이어그램이다.

**세 다이어그램.** $F$는 8자 매듭의 다이어그램 O1− U2− O3+ U4+ O2− U1− O4+ U3+이다. 다음 두 코드의 다이어그램을 **화이트헤드 연환**(Whitehead link)과 **보로메오 연환**(Borromean rings)의 다이어그램이라 하고 $W$, $B$로 쓴다.

- $W$: (O1+ U2− O4− U5− O2− U3+)(U1+ O3+ U4− O5−)
- $B$: (O1+ U2− O4− U5+)(U1+ O3+ U4− O6−)(O2− U3+ O5+ U6−)

다음이 성립한다.

1. ($T_n$의 값) $T_n$의 성분의 수는 $n$이 홀수이면 $1$, 짝수이면 $2$이고
   $$
   \begin{aligned}
   &\mathsf{Jo}_{T_n} = (-A^{-2})^{n - 1} \\
   &\quad \cdot \Bigl( 1 + \sum_{j=2}^{n} (-1)^j A^{-4j} \Bigr)
   \end{aligned}
   $$
   이다. $n \ge 2$이면 $\operatorname{maxdeg} \mathsf{Jo}_{T_n} = -2(n - 1)$이고 $\operatorname{mindeg} \mathsf{Jo}_{T_n} = -6n + 2$이다.
2. (끝없이 많은 매듭) $m \ne n$이면 $T_m$과 $T_n$은 동치가 아니다. $n \ge 2$이면 $T_n$은 $T_n^-$와도 $T_n^{\times}$와도 동치가 아니고, 교차점 없는 다이어그램과도 동치가 아니다. 특히 매듭 다이어그램 $T_1, T_3, T_5, \dots$ 가운데 어느 둘도 동치가 아니다.
3. (8자 매듭)
   $$
   \begin{aligned}
   \mathsf{Jo}_F = {} & A^8 - A^4 + 1 \\
   & - A^{-4} + A^{-8}
   \end{aligned}
   $$
   이다. $F$는 자명한 매듭 다이어그램이 아니고, 모든 $n \ge 1$에서 $T_n$, $T_n^-$, $T_n^{\times}$와 동치가 아니다.
4. (화이트헤드 연환) $W$의 두 연결수는 모두 $0$이고
   $$
   \begin{aligned}
   \mathsf{Jo}_W = {} & A^{14} - 2A^{10} + A^6 \\
   & - 2A^2 + A^{-2} - A^{-6}
   \end{aligned}
   $$
   이다. $W$는 $\bigcirc\bigcirc$와 동치가 아니다.
5. (보로메오 연환) $B$의 여섯 연결수는 모두 $0$이고
   $$
   \begin{aligned}
   \mathsf{Jo}_B = {} & -A^{12} + 3A^8 - 2A^4 + 4 \\
   & - 2A^{-4} + 3A^{-8} - A^{-12}
   \end{aligned}
   $$
   이다. $B$는 $\bigcirc\bigcirc\bigcirc$와 동치가 아니다.
:::

:::english
**The diagrams $T_n$.** For $n \ge 1$ let $T_n = (\{1, \dots, n\}, \varepsilon, \nu, 0)$ with all signs $1$, $\nu(i_o) = (i+1)_u$ and $\nu(i_u) = (i+1)_o$ for $1 \le i < n$, $\nu(n_o) = 1_u$ and $\nu(n_u) = 1_o$. Thus $T_2$ is the diagram of the Hopf link and $T_3$ that of the right-handed trefoil.

**Three diagrams.** Let $F$ be the diagram of the figure-eight knot, and let $W$ and $B$ be the diagrams of the *Whitehead link* and the *Borromean rings* given by the codes in the Korean statement. Put $\delta = -A^2 - A^{-2}$.

1. (Values for $T_n$) $T_n$ has one component if $n$ is odd and two if $n$ is even, and $\mathsf{Jo}_{T_n} = (-A^{-2})^{n-1} \bigl( 1 + \sum_{j=2}^{n} (-1)^j A^{-4j} \bigr)$. For $n \ge 2$ its top degree is $-2(n-1)$ and its lowest degree is $-6n + 2$.
2. (Infinitely many knots) If $m \ne n$, then $T_m$ and $T_n$ are not equivalent. For $n \ge 2$ the diagram $T_n$ is equivalent neither to $T_n^-$ nor to $T_n^\times$ nor to a diagram without crossings. In particular no two of the knot diagrams $T_1, T_3, T_5, \dots$ are equivalent.
3. (The figure-eight knot) $\mathsf{Jo}_F = A^8 - A^4 + 1 - A^{-4} + A^{-8}$. The diagram $F$ is not a diagram of the trivial knot, and it is not equivalent to $T_n$, $T_n^-$ or $T_n^\times$ for any $n \ge 1$.
4. (The Whitehead link) Both linking numbers of $W$ are $0$, and $\mathsf{Jo}_W = A^{14} - 2A^{10} + A^6 - 2A^2 + A^{-2} - A^{-6}$. The diagram $W$ is not equivalent to $\bigcirc\bigcirc$.
5. (The Borromean rings) All six linking numbers of $B$ are $0$, and $\mathsf{Jo}_B = -A^{12} + 3A^8 - 2A^4 + 4 - 2A^{-4} + 3A^{-8} - A^{-12}$. The diagram $B$ is not equivalent to $\bigcirc\bigcirc\bigcirc$.
:::

## 직관

엉킨 이어폰 줄을 풀 때 우리는 "여기 한 군데만 위아래가 바뀌면 풀리겠는데" 하고 말합니다. 스켕 관계로 하는 계산이 그렇습니다. 교차점 하나를 골라 위아래를 바꾸어 보고, 또 방향대로 풀어 봅니다. 두 결과가 이미 값을 아는 다이어그램으로 줄어들면 원래 다이어그램의 값이 나옵니다. 상태를 다 더하면 교차점이 여섯 개일 때 $64$항인데, 교차점을 잘 고르면 몇 줄로 끝납니다.

$T_n$은 두 가닥을 같은 쪽으로 $n$번 꼰 뒤 양 끝을 이은 것입니다. 마지막 꼬임을 바꾸면 바로 앞의 꼬임과 상쇄되어 꼬임이 둘 줄고, 방향대로 풀면 하나 줄어듭니다. 그래서 $T_n$의 값은 $T_{n-1}$과 $T_{n-2}$의 값으로 정해집니다.

화이트헤드 연환과 보로메오 연환은 연결수로는 풀린 것과 구별되지 않습니다. 보로메오 연환에서는 어느 성분 하나를 치우면 나머지 둘이 떨어지지만, 셋이 함께 있으면 떼어 놓을 수 없습니다. 둘씩 견주는 연결수가 놓치는 것을 존스 다항식은 봅니다.

## 증명

:::idea
교차점 하나를 고르고, 그것을 바꾼 다이어그램과 방향대로 푼 다이어그램을 R1, R2, R3으로 줄인 뒤 스켕 관계의 4를 쓴다.
:::

:::hint
부호가 $-1$인 교차점을 고르면 구하는 것이 $D_-$이므로 스켕 관계의 4의 둘째 식을 씁니다. (4)에서는 $5$를, (5)에서는 $1$을 골라 보세요.
:::

:::proof
[[skein-relation|존스 다항식의 스켕 관계]]의 4의 두 식을 이 증명에서 "첫 식", "둘째 식"이라 부른다. 방향대로 풀 때는 $c_o$의 다음을 $\nu(c_u)$로, $c_u$의 다음을 $\nu(c_o)$로 바꾼 뒤 $c$를 지운다.

**(1)** $\nu$는 $i$를 하나씩 늘리면서(마지막 다음은 처음으로) 위와 아래를 번갈아 바꾼다. $1_o$에서 $n$번 가면 $n$이 짝수일 때 $1_o$, 홀수일 때 $1_u$이고, 그 전에는 이름이 $1$인 통과를 지나지 않는다. 따라서 $n$이 짝수이면 궤도는 원소가 $n$개씩인 둘이고, 홀수이면 원소가 $2n$개인 하나이다.

$J_n = \mathsf{Jo}_{T_n}$으로 쓴다. $T_1$은 R1로 $\bigcirc$가 되므로 $J_1 = 1$이다. $n \ge 2$라 하고 $T_n$의 교차점 $n$에 첫 식을 쓴다.

$n$을 방향대로 풀면 $\nu((n-1)_o) = n_u$, 고친 다음 통과에서 $n_u$의 다음은 $\nu(n_o) = 1_u$이므로 $(n-1)_o$의 다음은 $1_u$이고, 마찬가지로 $(n-1)_u$의 다음은 $1_o$이다. 나머지는 그대로이므로 $T_{n-1}$을 얻는다.

$n$을 바꾸면 $(n-1)_o$의 다음이 $n_o$, $(n-1)_u$의 다음이 $n_u$, $n_u$의 다음이 $1_u$, $n_o$의 다음이 $1_o$이고 $n$의 부호는 $-1$이다. $n - 1$과 $n$의 부호가 다르므로 R2로 둘을 지울 수 있다. $n \ge 3$이면 $(n-2)_o$의 다음은 $(n-1)_u$, $n_u$를 지나 $1_u$이고 $(n-2)_u$의 다음은 $(n-1)_o$, $n_o$를 지나 $1_o$이므로 $T_{n-2}$를 얻는다. $n = 2$이면 $\bigcirc\bigcirc$를 얻는다. 따라서 존스 다항식의 1과 3에 의해
$$
\begin{aligned}
J_2 &= A^{-8}\delta - (A^{-2} - A^{-6}) \\
&= -A^{-2} - A^{-10}, \\
J_n &= A^{-8}J_{n-2} \\
&\quad - (A^{-2} - A^{-6})J_{n-1} \quad (n \ge 3)
\end{aligned}
$$
이다.

$q = A^{-2}$, $Q_n = 1 + \sum_{j=2}^{n} (-1)^j q^{2j}$로 두고 $J_n = (-q)^{n-1}Q_n$임을 [[mathematical-induction|귀납법]]으로 보인다. $J_1 = 1$이고 $J_2 = -q - q^5 = (-q)(1 + q^4)$이므로 $n = 1, 2$에서 맞다. $n \ge 3$이면
$$
\begin{aligned}
J_n &= q^4 (-q)^{n-3} Q_{n-2} \\
&\quad - (q - q^3)(-q)^{n-2} Q_{n-1} \\
&= (-q)^{n-1} \\
&\quad \cdot \bigl( q^2 Q_{n-2} + (1 - q^2) Q_{n-1} \bigr) \\
&= (-q)^{n-1} \\
&\quad \cdot \bigl( Q_{n-1} - q^2 (Q_{n-1} - Q_{n-2}) \bigr)
\end{aligned}
$$
이다. $Q_{n-1} - Q_{n-2} = (-1)^{n-1} q^{2(n-1)}$이므로($n - 1 \ge 2$) 괄호 안은 $Q_{n-1} + (-1)^n q^{2n} = Q_n$이다.

$n \ge 2$이면 $Q_n$의 $A$에 대한 최고차항은 $1$, 최저차항은 $(-1)^n A^{-4n}$이므로 [[laurent-polynomial-ring|로랑 다항식환]]의 7의 (ii)에 의해 최고차수는 $-2(n-1)$, 최저차수는 $-4n - 2(n - 1) = -6n + 2$이다.

**(2)** $n \ge 2$에서 $J_n$의 최고차수 $-2(n-1)$은 음수이고 $n$마다 다르며, $J_1 = 1$의 최고차수는 $0$이다. 존스 다항식의 1에 의해 $m \ne n$이면 $T_m$과 $T_n$은 동치가 아니다. $n \ge 2$이면 $J_n$은 음의 지수에만 $0$이 아닌 계수를 가지므로 $A$에 $A^{-1}$을 대입한 것과 다르다. [[jones-polynomial-properties|존스 다항식의 성질]]의 1의 (iii)에 의해 거울상과 교차점을 모두 바꾼 것 어느 쪽과도 동치가 아니다. 교차점 없는 원 $k$개의 값 $\delta^{k-1}$은 $A$에 $A^{-1}$을 대입해도 그대로이므로 $J_n$과 다르다.

**(3)** $F$의 교차점 $2$에 둘째 식을 쓴다. $2$를 바꾸면 O1− O2+ O3+ U4+ U2+ U1− O4+ U3+이다. $1$과 $2$의 부호가 다르고 $\nu(1_o) = 2_o$, $\nu(2_u) = 1_u$이므로 R2로 O3+ U4+ O4+ U3+을 얻고, $4$에 R1, 남은 $3$에 R1을 하면 $\bigcirc$이다. $2$를 방향대로 풀면 $1_o$의 다음이 $1_u$, $4_u$의 다음이 $3_o$가 되어 (O1− U1− O4+ U3+)(O3+ U4+)이고, $1$에 R1을 하면 (O4+ U3+)(O3+ U4+)이다. 이것은 $T_2$와 동형이다. 따라서
$$
\begin{aligned}
\mathsf{Jo}_F &= A^8 \\
&\quad + (A^6 - A^2)(-A^{-2} - A^{-10}) \\
&= A^8 - A^4 + 1 \\
&\quad - A^{-4} + A^{-8}
\end{aligned}
$$
이다. $1$이 아니므로 자명한 매듭 다이어그램이 아니고, $T_1$, $T_1^-$, $T_1^{\times}$는 교차점이 하나인 매듭 다이어그램이라 자명하므로(다이어그램의 동치의 4) $F$와 동치가 아니다. $n \ge 2$이면 $\mathsf{Jo}_{T_n}$은 음의 지수에만, $T_n^-$와 $T_n^{\times}$의 존스 다항식은 양의 지수에만 $0$이 아닌 계수를 가지므로 $\mathsf{Jo}_F$와 다르다.

**(4)** $W$의 첫 성분을 $X$, 둘째 성분을 $Y$라 하자. $X$가 위, $Y$가 아래인 교차점은 부호가 $1$인 $1$과 $-1$인 $4$이고, $Y$가 위, $X$가 아래인 교차점은 부호가 $1$인 $3$과 $-1$인 $5$이다. 두 연결수는 모두 $0$이다. $2$는 $X$의 자기 교차점이다.

$W$의 교차점 $5$에 둘째 식을 쓴다. $5$를 바꾸면
$$
\begin{gathered}
(\text{O1+ U2− O4− O5+ O2− U3+}) \\
(\text{U1+ O3+ U4− U5+})
\end{gathered}
$$
이다. $4$와 $5$의 부호가 다르고 $\nu(4_o) = 5_o$, $\nu(4_u) = 5_u$이므로 R2로 (O1+ U2− O2− U3+)(U1+ O3+)을 얻고, $2$에 R1을 하면 (O1+ U3+)(U1+ O3+)이다. 이것은 $T_2$와 동형이다. $5$를 방향대로 풀면 $4_o$의 다음이 $1_u$, $4_u$의 다음이 $2_o$가 되어
$$
\begin{gathered}
\text{O1+ U2− O4− U1+} \\
\text{O3+ U4− O2− U3+}
\end{gathered}
$$
이다. 한편 $F^{\mathsf r}$을 $4_o$부터 적으면 O4+ U1− O2− U4+ O3+ U2− O1− U3+이고, 이름 $4, 1, 2, 3$을 $1, 2, 4, 3$으로 차례로 바꾸면 위의 코드가 된다. 따라서 이것은 $F^{\mathsf r}$과 동형이고 존스 다항식의 성질의 1의 (i)에 의해 값은 $\mathsf{Jo}_F$이다. 그러므로
$$
\begin{aligned}
\mathsf{Jo}_W &= A^8(-A^{-2} - A^{-10}) \\
&\quad + (A^6 - A^2)\,\mathsf{Jo}_F
\end{aligned}
$$
이다. $A^6\,\mathsf{Jo}_F = A^{14} - A^{10} + A^6 - A^2 + A^{-2}$, $A^2\,\mathsf{Jo}_F = A^{10} - A^6 + A^2 - A^{-2} + A^{-6}$이므로 정리하면 진술의 식이다. $\delta$와 다르므로 $W$는 $\bigcirc\bigcirc$와 동치가 아니다.

**(5)** $B$의 세 성분을 차례로 $X_1, X_2, X_3$이라 하자. 서로 다른 두 성분의 순서쌍마다 위에 있는 쪽을 먼저 적으면, $1$(부호 $1$)과 $4$(부호 $-1$)는 $(X_1, X_2)$, $3$(부호 $1$)과 $6$(부호 $-1$)은 $(X_2, X_3)$, $5$(부호 $1$)와 $2$(부호 $-1$)는 $(X_3, X_1)$의 교차점이다. 나머지 순서쌍에는 교차점이 없다. 여섯 연결수는 모두 $0$이다.

$B$의 교차점 $1$에 첫 식을 쓴다. $1$을 방향대로 풀면 $5_u$의 다음이 $3_o$, $6_o$의 다음이 $2_u$가 되어
$$
\begin{gathered}
(\text{O3+ U4− O6− U2− O4− U5+}) \\
(\text{O2− U3+ O5+ U6−})
\end{gathered}
$$
이다. 이름 $2, 3, 4, 5, 6$을 $5, 1, 2, 3, 4$로 차례로 바꾸면 (O1+ U2− O4− U5− O2− U3+)(O5− U1+ O3+ U4−)이고, 이것은 $W$이다.

$1$을 바꾸면
$$
\begin{gathered}
(\text{U1− U2− O4− U5+}) \\
(\text{O1− O3+ U4− O6−}) \\
(\text{O2− U3+ O5+ U6−})
\end{gathered}
$$
이다. 여기에 R3의 $c_1, c_2, c_3$을 차례로 $3, 1, 2$로 하는 움직임을 한다. 위 가닥의 쌍은 $\{3_o, 1_o\}$, 가운데 가닥의 쌍은 $\{3_u, 2_o\}$, 아래 가닥의 쌍은 $\{1_u, 2_u\}$이다. $\nu(1_o) = 3_o$, $\nu(2_o) = 3_u$, $\nu(1_u) = 2_u$이므로 $\alpha = -1$, $\beta = -1$, $\gamma = 1$이고, 세 부호는 차례로 $1$, $-1$, $-1$이다. $\alpha \cdot (-1) = 1 = \beta \cdot (-1)$이고 $\gamma \cdot (-1) = -1 = \beta \cdot 1$이므로 [[reidemeister-moves|라이데마이스터 움직임]]의 부호의 조건을 만족한다. 세 쌍의 자리를 바꾸면
$$
\begin{gathered}
(\text{U2− U1− O4− U5+}) \\
(\text{O3+ O1− U4− O6−}) \\
(\text{U3+ O2− O5+ U6−})
\end{gathered}
$$
이다. $2$와 $5$의 부호가 다르고 $\nu(2_o) = 5_o$, $\nu(5_u) = 2_u$이므로 R2로 (U1− O4−)(O3+ O1− U4− O6−)(U3+ U6−)를 얻는다. $6$과 $3$의 부호가 다르고 $\nu(6_o) = 3_o$, $\nu(3_u) = 6_u$이므로 다시 R2로 (U1− O4−)(O1− U4−)$\bigcirc$를 얻는다. 앞의 두 성분은 $T_2^-$와 동형이므로 이 다이어그램의 존스 다항식은 존스 다항식의 성질의 1과 2에 의해
$$
\begin{aligned}
&\delta\,(-A^{2} - A^{10}) \\
&\quad = A^{12} + A^8 + A^4 + 1
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
\mathsf{Jo}_B &= A^{-8}(A^{12} + A^8 + A^4 + 1) \\
&\quad - (A^{-2} - A^{-6})\,\mathsf{Jo}_W
\end{aligned}
$$
이다. 첫 줄은 $A^4 + 1 + A^{-4} + A^{-8}$이고
$$
\begin{aligned}
A^{-2}\,\mathsf{Jo}_W &= A^{12} - 2A^8 + A^4 \\
&\quad - 2 + A^{-4} - A^{-8}, \\
A^{-6}\,\mathsf{Jo}_W &= A^{8} - 2A^4 + 1 \\
&\quad - 2A^{-4} + A^{-8} - A^{-12}
\end{aligned}
$$
이므로 정리하면 진술의 식이다. $\delta^2 = A^4 + 2 + A^{-4}$와 다르므로 $B$는 $\bigcirc\bigcirc\bigcirc$와 동치가 아니다.
:::

## 예시와 반례

:::example[$t$로 옮긴 표]
존스 다항식의 2의 규칙으로 $A^{-4m}$을 $t^m$으로, $A^{-4m-2}$를 $t^{m + 1/2}$로 적으면 다음과 같습니다.

| 다이어그램 | $V(t)$ |
|---|---|
| $T_2$ | $-t^{1/2} - t^{5/2}$ |
| $T_3$ | $t + t^3 - t^4$ |
| $T_5$ | $t^2 + t^4 - t^5 + t^6 - t^7$ |
| $F$ | $t^{-2} - t^{-1} + 1 - t + t^2$ |

$W$는 $t^{-7/2} - 2t^{-5/2} + t^{-3/2} - 2t^{-1/2} + t^{1/2} - t^{3/2}$이고, $B$는 $-t^{-3} + 3t^{-2} - 2t^{-1} + 4 - 2t + 3t^2 - t^3$입니다.
:::

:::example[계수의 합으로 하는 검산]
존스 다항식의 성질의 4에 의해 계수의 합은 성분이 $1, 2, 3$개일 때 $1, -2, 4$여야 합니다. $\mathsf{Jo}_F$에서는 $1 - 1 + 1 - 1 + 1 = 1$, $\mathsf{Jo}_W$에서는 $1 - 2 + 1 - 2 + 1 - 1 = -2$, $\mathsf{Jo}_B$에서는 $-1 + 3 - 2 + 4 - 2 + 3 - 1 = 4$입니다.
:::

:::counterexample[거울상과 가르지 못하는 8자 매듭]
$\mathsf{Jo}_F$는 $A$를 $A^{-1}$로 바꾸어도 그대로입니다. 그래서 존스 다항식으로는 $F$와 $F^{\times}$가 동치가 아니라는 말을 할 수 없습니다. 값이 대칭이라는 것이 두 다이어그램이 동치라는 증명도 아닙니다. 동치인지 알려면 움직임의 열을 찾거나 다른 불변량을 써야 합니다.
:::

:::counterexample[연결수가 모두 $0$이면 떨어진다는 짐작]
$W$는 연결수가 모두 $0$이지만 $\bigcirc\bigcirc$와 동치가 아닙니다. 연결수는 두 성분이 서로를 위아래로 지나는 교차점의 부호를 더한 것이라, 부호가 다른 교차점끼리 지워진 뒤에 남는 얽힘을 보지 못합니다.
:::

## 확인 질문

:::check[보로메오 연환에서 성분 하나를 치우면]
$B$의 코드에서 셋째 성분이 지나는 교차점의 이름을 모두 지우면 앞의 두 성분에 무엇이 남나요? 그것은 $\bigcirc\bigcirc$와 동치인가요?

**답.** 셋째 성분은 $2, 3, 5, 6$을 지나므로 (O1+ O4−)(U1+ U4−)가 남습니다. $1$과 $4$의 부호가 다르고 위끼리, 아래끼리 이웃하므로 R2로 $\bigcirc\bigcirc$가 됩니다.
:::

:::check[$T_4$의 값]
(1)로 $\mathsf{Jo}_{T_4}$를 적고, 점화식으로 $T_2$와 $T_3$의 값에서 얻은 것과 견주어 보세요.

**답.** (1)은 $-A^{-6}(1 + A^{-8} - A^{-12} + A^{-16}) = -A^{-6} - A^{-14} + A^{-18} - A^{-22}$입니다. 점화식으로는 $A^{-8}(-A^{-2} - A^{-10})$에서 $(A^{-2} - A^{-6})(A^{-4} + A^{-12} - A^{-16})$을 뺍니다. 뒤의 곱은 $A^{-6} + A^{-14} - A^{-18} - A^{-10} - A^{-18} + A^{-22}$이므로 결과는 $-A^{-6} - A^{-14} + A^{-18} - A^{-22}$로 같습니다.
:::
