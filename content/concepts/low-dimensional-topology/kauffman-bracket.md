---
title: 카우프만 괄호
title_en: The Kauffman Bracket
aliases: [카우프만 괄호 다항식, 괄호 다항식, 상태합, Kauffman bracket polynomial, bracket polynomial, state sum]
kind: definition
field: low-dimensional-topology
msc: ["57K14"]
level: undergrad
summary: 모든 교차점을 푸는 방법마다 부정원의 거듭제곱과 원의 개수로 정한 항을 만들어 모두 더하면 카우프만 괄호가 된다. 괄호는 교차점 하나를 풀어 계산할 수 있고, 그 풀기 규칙과 원에서의 값으로 하나로 정해진다.
requires: [set, set-operations, function, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, number-of-functions, ring, ring-homomorphism, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, laurent-polynomial-ring, prime-number, well-ordering-principle, even-and-odd, link-diagram, link-diagram-examples, mirror-reverse-crossing-change, unoriented-diagram-and-smoothing]
proof: full
sources:
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Definition V.3.1, Proposition V.3.2 (i), p. 41; 그 증명과 식 V.3.3, p. 42"
    checked: original
    note: "출처는 (3)의 세 규칙을 괄호의 정의로 삼고, 상태마다의 항을 더한 식 V.3.3 을 그 결과로 적는다. 이 항목은 거꾸로 상태의 합을 정의로 두고 세 규칙을 (1)과 (2)로, 규칙이 괄호를 정한다는 것을 (3)으로 보인다."
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, pp. 72–73; 9절, pp. 85–86과 Figure 60"
    checked: original
    note: "출처는 상태의 합을 괄호의 정의로 적고 평면이 아닌 다이어그램에도 쓴다. 9절은 δ = −A² − A⁻² 와 두 풀기의 식을 적고 세잎매듭의 괄호를 계산한다. 값 −A⁵ − A⁻³ + A⁻⁷ 은 '오른손 세잎매듭의 괄호'의 값과 같다. 출처는 교차점을 바꾸는 식으로, 이 항목은 여덟 상태를 더해서 계산한다."
  - ref: afp-knot-theory
    loc: "Kauffman_Matrix.thy:151 (brickmat), :288 (blockmat), :718 (kauff_mat)"
    checked: original
    note: "출처는 다이어그램을 엉킴 조각의 낱말로 적고 괄호를 그 낱말의 행렬 곱으로 정하는 형식 증명이다. 이 항목의 상태합과 다른 길이다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "1절, 식 (1), p. 1; 2절, 식 (3), p. 4"
    checked: original
    note: "출처는 곡면 위의 다이어그램에서 상태마다 원 가운데 곡면 안에서 줄어드는 것의 개수만큼 δ 를 곱하고 나머지 원은 그대로 남기는 합을 적는다. 평면에서 읽으면 δ 의 지수가 원의 개수 그대로이므로, 이 항목의 괄호에 δ 를 한 번 더 곱한 것이 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
방향을 잊은 다이어그램 $U = (C, \alpha, k)$, 상태 $s$와 원의 개수 $|sU|$, 풀기 $U_c^{1}$, $U_c^{-1}$, 다이어그램 $D$의 $D^{\flat}$과 $D^{\parallel c}$는 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 것이다. 다이어그램 $D$와 동형, $\bigcirc$는 [[link-diagram|연환 다이어그램]], $D^-$, $D^{\mathsf r}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다. 환 $\mathbb{Z}[A^{\pm 1}]$은 부정원을 $A$로 쓴 [[laurent-polynomial-ring|로랑 다항식환]]이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$\mathbb{Z}[A^{\pm 1}]$의 원소
$$
\delta = -A^2 - A^{-2}
$$
를 정해 둔다. 상태 $s$에서 값이 $1$인 교차점이 $a$개, $-1$인 교차점이 $b$개일 때 $e(s) = a - b$로 두고 $s$의 **지수**라 한다. 곧 A-풀기를 한 교차점의 개수에서 B-풀기를 한 교차점의 개수를 뺀 것이다.

**카우프만 괄호.** $C$에서 $\{1, -1\}$로의 함수 전체의 집합 $\{1, -1\}^C$는 원소를 $2^{|C|}$개 갖는 유한집합이다([[number-of-functions|함수의 개수]]). 방향을 잊은 다이어그램 $U$에 대하여
$$
\langle U \rangle_{\mathrm K} = \sum_{s \in \{1, -1\}^C} A^{e(s)}\, \delta^{|sU| - 1}
$$
을 $U$의 **카우프만 괄호**(Kauffman bracket), 줄여서 괄호라 한다. $|sU| \ge 1$이므로 $\delta$의 지수는 $0$ 이상이다. 다이어그램 $D$에 대해서는 $\langle D \rangle_{\mathrm K} = \langle D^{\flat} \rangle_{\mathrm K}$로 둔다. $\langle D \rangle_{\mathrm K} \in \mathbb{Z}[A^{\pm 1}]$이다. 첨자 $\mathrm K$는 이 괄호를 생성한 부분군이나 내적의 괄호와 가르려고 붙인다.

다음이 성립한다. $U = (C, \alpha, k)$는 방향을 잊은 다이어그램이고 $D = (C, \varepsilon, \nu, k)$는 다이어그램이다.

1. (교차점 없는 원) $\langle \bigcirc \rangle_{\mathrm K} = 1$이다. $C = \emptyset$이면 $\langle U \rangle_{\mathrm K} = \delta^{k - 1}$이고, 아무 $U$에서나 $U^{+} = (C, \alpha, k + 1)$이면 $\langle U^{+} \rangle_{\mathrm K} = \delta\, \langle U \rangle_{\mathrm K}$이다.
2. (교차점 하나 풀기) $c \in C$이면
   $$
   \langle U \rangle_{\mathrm K} = A\, \langle U_c^{1} \rangle_{\mathrm K} + A^{-1}\, \langle U_c^{-1} \rangle_{\mathrm K}
   $$
   이다. $D$로 쓰면 $\varepsilon = \varepsilon_c$에 대하여
   $$
   \begin{aligned}
   \langle D \rangle_{\mathrm K} = {} & A^{\varepsilon}\, \langle D^{\parallel c} \rangle_{\mathrm K} \\
   & + A^{-\varepsilon}\, \langle (D^{\flat})_c^{-\varepsilon} \rangle_{\mathrm K}
   \end{aligned}
   $$
   이다.
3. (세 규칙이 괄호를 정한다) $F$가 방향을 잊은 다이어그램 $U$마다 $\mathbb{Z}[A^{\pm 1}]$의 원소 $F(U)$를 하나씩 정하는 규칙이고 다음 셋을 만족하면, 모든 $U$에서 $F(U) = \langle U \rangle_{\mathrm K}$이다.
   - (i) $C = \emptyset$이고 $k = 1$이면 $F(U) = 1$이다.
   - (ii) 모든 $U$에서 $F(U^{+}) = \delta F(U)$이다.
   - (iii) 모든 $U$와 그 교차점 $c$에서 $F(U) = A F(U_c^{1}) + A^{-1} F(U_c^{-1})$이다.
4. (지수의 짝홀) $j$와 $|C|$의 짝홀이 다르면 $\operatorname{coef}_j(\langle U \rangle_{\mathrm K}) = 0$이다.
5. ($A = 1$에서의 값) $A$에 $1$을 대입한 값, 곧 계수의 합은
   $$
   (-1)^{|C|} (-2)^{n - 1}
   $$
   이다. 여기서 $n$은 $U$의 모든 교차점을 그대로 지나가게 하는, 값이 모두 $0$인 넓은 상태의 원의 개수이다. $U = D^{\flat}$이면 $n$은 $D$의 성분의 수이다. 특히 $\langle U \rangle_{\mathrm K} \ne 0$이다.
6. (이름과 세 조작) $D$와 $D'$이 동형이면 $\langle D \rangle_{\mathrm K} = \langle D' \rangle_{\mathrm K}$이고, $\langle D^{\mathsf r} \rangle_{\mathrm K} = \langle D \rangle_{\mathrm K}$이다. $f(A) = \langle D \rangle_{\mathrm K}$로 쓰면 $\langle D^- \rangle_{\mathrm K}$와 $\langle D^{\times} \rangle_{\mathrm K}$는 둘 다 $f(A^{-1})$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것과 짝수, 홀수는 [[even-and-odd]]를 쓴다.
:::

:::english
Unoriented diagrams $U = (C, \alpha, k)$, states $s$, the numbers $|sU|$, the smoothings $U_c^{1}, U_c^{-1}$, and $D^\flat$, $D^{\parallel c}$ are as in the entry on smoothings; $\mathbb{Z}[A^{\pm 1}]$ is the Laurent polynomial ring with indeterminate $A$. Put $\delta = -A^2 - A^{-2}$. For a state $s$ let $e(s)$ be the number of crossings with value $1$ minus the number of crossings with value $-1$.

**The Kauffman bracket** of $U$ is
$$
\langle U \rangle_{\mathrm K} = \sum_{s \in \{1,-1\}^C} A^{e(s)}\, \delta^{|sU| - 1} \in \mathbb{Z}[A^{\pm 1}],
$$
and $\langle D \rangle_{\mathrm K} = \langle D^\flat \rangle_{\mathrm K}$ for a diagram $D$.

1. (Free circles) $\langle \bigcirc \rangle_{\mathrm K} = 1$. If $C = \emptyset$, then $\langle U \rangle_{\mathrm K} = \delta^{k-1}$. For any $U$, with $U^+ = (C, \alpha, k+1)$, we have $\langle U^+ \rangle_{\mathrm K} = \delta \langle U \rangle_{\mathrm K}$.
2. (Resolving a crossing) For $c \in C$ we have $\langle U \rangle_{\mathrm K} = A \langle U_c^1 \rangle_{\mathrm K} + A^{-1} \langle U_c^{-1} \rangle_{\mathrm K}$. For a diagram $D$ and $\varepsilon = \varepsilon_c$ this reads $\langle D \rangle_{\mathrm K} = A^{\varepsilon} \langle D^{\parallel c} \rangle_{\mathrm K} + A^{-\varepsilon} \langle (D^\flat)_c^{-\varepsilon} \rangle_{\mathrm K}$.
3. (The three rules determine the bracket) Let $F$ assign to each unoriented diagram $U$ an element of $\mathbb{Z}[A^{\pm 1}]$ such that (i) $F(U) = 1$ if $C = \emptyset$ and $k = 1$, (ii) $F(U^+) = \delta F(U)$ for all $U$, and (iii) $F(U) = A F(U_c^1) + A^{-1} F(U_c^{-1})$ for all $U$ and all crossings $c$ of $U$. Then $F(U) = \langle U \rangle_{\mathrm K}$ for all $U$.
4. (Parity of exponents) If $j$ and $|C|$ have different parity, then $\operatorname{coef}_j(\langle U \rangle_{\mathrm K}) = 0$.
5. (Value at $A = 1$) Substituting $1$ for $A$, that is, adding the coefficients, gives $(-1)^{|C|}(-2)^{n-1}$, where $n$ is the number of circles of the wide state with all values $0$. If $U = D^\flat$, then $n$ is the number of components of $D$. In particular $\langle U \rangle_{\mathrm K} \ne 0$.
6. (Names and three operations) Isomorphic diagrams have the same bracket, and $\langle D^{\mathsf r} \rangle_{\mathrm K} = \langle D \rangle_{\mathrm K}$. If $f(A) = \langle D \rangle_{\mathrm K}$, then $\langle D^- \rangle_{\mathrm K}$ and $\langle D^\times \rangle_{\mathrm K}$ are both $f(A^{-1})$.
:::

## 직관

뷔페에서 접시마다 두 가지 소스 가운데 하나를 고른다고 합시다. 접시가 $n$개이면 고르는 방법은 $2^n$가지입니다. 고른 방법마다 영수증을 한 장씩 끊고 모두 더한 것이 괄호입니다. 영수증에는 두 가지가 적힙니다. A-풀기를 고를 때마다 $A$가, B-풀기를 고를 때마다 $A^{-1}$이 곱해지고, 다 고른 뒤에 남은 원의 개수에 따라 $\delta$가 곱해집니다.

원 하나만 남으면 $\delta$를 곱하지 않고, 하나 늘 때마다 $\delta$를 한 번씩 곱합니다. $\delta$를 왜 $-A^2 - A^{-2}$로 두는지는 아직 보이지 않습니다. 정의만으로는 $\delta$ 자리에 아무 원소나 넣어도 (1)–(3)과 비슷한 규칙이 나옵니다. 이 값이 필요해지는 곳은 다음 항목에서 두 번째 움직임을 확인할 때입니다.

(2)는 영수증 더미를 교차점 $c$에서 고른 소스에 따라 두 더미로 나눈 것일 뿐입니다. 그런데 이것 덕분에 큰 다이어그램의 괄호를 교차점이 하나 적은 두 다이어그램의 괄호로 바꾸어 계산할 수 있습니다. (3)은 그 계산을 끝까지 하면 답이 하나로 정해진다는 말입니다.

## 증명

:::idea
상태를 $c$에서의 값으로 나누고, 풀기 항목의 2로 원의 개수를 옮기면 (2)가 나온다. (5)는 $A = 1$에서 $\delta = -2$이고, 세 이음의 원의 개수가 $n$, $n$, $n + 1$ 꼴이므로 세 항의 합이 $0$이 된다는 데서 나온다.
:::

:::hint
(5)에서는 두 풀기의 항의 합을 그대로 지나가게 하는 이음의 항으로 바꾸어 보세요. $1 + 1 + (-2) = 0$입니다.
:::

:::proof
**(1)** $C = \emptyset$이면 상태는 빈 함수 하나이고 지수는 $0$, 원의 개수는 $k$이므로 괄호는 $\delta^{k-1}$이다. $k = 1$이면 $1$이다. $U$와 $U^+$는 상태의 집합이 같고 $|sU^+| = |sU| + 1$이므로, $\langle U^+ \rangle_{\mathrm K}$의 각 항은 $\langle U \rangle_{\mathrm K}$의 항의 $\delta$배이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 6의 (i)로 $\delta$를 묶어 낸다.

**(2)** $v \in \{1, -1\}$에 대하여 $s(c) = v$인 상태 $s$에 $C - \{c\}$로의 제한 $s'$을 대응시키는 함수는 $\{s : s(c) = v\}$에서 $\{1, -1\}^{C - \{c\}}$로의 전단사이다. $e(s) = e(s') + v$이고 [[unoriented-diagram-and-smoothing|방향을 잊은 다이어그램과 풀기]]의 2에 의해 $|sU| = |s'U_c^v|$이다. 아벨군 값의 유한집합 위의 합의 3과 6의 (i)에 의해
$$
\begin{aligned}
&\sum_{s(c) = v} A^{e(s)} \delta^{|sU| - 1} \\
&\quad = A^v \sum_{s'} A^{e(s')} \delta^{|s'U_c^v| - 1} \\
&\quad = A^v \langle U_c^v \rangle_{\mathrm K}
\end{aligned}
$$
이고, 같은 항목의 7의 (ii)에 의해 두 $v$의 것을 더하면 $\langle U \rangle_{\mathrm K}$이다. 둘째 식은 $U = D^{\flat}$에 이것을 쓰고, 방향을 잊은 다이어그램과 풀기의 5의 (i)에 의해 $(D^{\flat})_c^{\varepsilon} = (D^{\parallel c})^{\flat}$인 것을 쓴 것이다.

**(3)** 괄호는 (1)과 (2)에 의해 세 규칙을 만족한다. $F$와 괄호가 같다는 것을 교차점의 개수에 대한 [[mathematical-induction|귀납법]]으로 보인다. $C = \emptyset$이면 $K_C = \emptyset$이므로 $\alpha$는 빈 함수이고, $U$는 $k \ge 1$로 정해진다. (i)과 (ii)를 $k$에 대한 귀납법으로 쓰면 $F(U) = \delta^{k - 1}$이다. $C \ne \emptyset$이면 $c \in C$를 하나 잡는다. $U_c^{1}$과 $U_c^{-1}$은 교차점이 하나 적으므로 귀납 가정에 의해 $F$와 괄호의 값이 같고, (iii)과 (2)에 의해 $U$에서도 같다.

**(4)** 상태 $s$에서 값이 $-1$인 교차점이 $b$개이면 $e(s) = |C| - 2b$이다. [[laurent-polynomial-ring|로랑 다항식환]]의 6의 (i)에 의해, 홀수 차 계수가 모두 $0$인 로랑 다항식 전체는 $h$를 $h(A^2)$으로 보내는 환 준동형의 상이므로 합과 곱에 대하여 닫혀 있다. $\delta$와 $A^{-2b}$가 여기에 들므로 $A^{-2b}\delta^{|sU| - 1}$도 든다. 따라서 이런 항의 합 $g$에 대하여 $\langle U \rangle_{\mathrm K} = A^{|C|} g$이고, 로랑 다항식환의 3에 의해 $\operatorname{coef}_j(\langle U \rangle_{\mathrm K}) = \operatorname{coef}_{j - |C|}(g)$이다. $j - |C|$가 홀수이면 이 값은 $0$이다.

**(5)** $f$에 $f(1)$을 대응시키는 것은 환 준동형이고 $f(1)$은 계수의 합이다(로랑 다항식환의 5의 (i)). $\delta$에 $1$을 대입하면 $-2$이다. $U$의 값이 모두 $0$인 넓은 상태의 원의 개수를 $n(U)$로 쓰고, $|C|$에 대한 귀납법으로
$$
\langle U \rangle_{\mathrm K}(1) = (-1)^{|C|} (-2)^{n(U) - 1}
$$
을 보인다. $C = \emptyset$이면 (1)과 $n(U) = k$에서 나온다. $c \in C$라 하고, $v \in \{1, -1, 0\}$에 대하여 $c$에서 $v$이고 나머지에서 $0$인 넓은 상태의 원의 개수를 $n_v$라 하자. 방향을 잊은 다이어그램과 풀기의 2에 의해 $n(U_c^v) = n_v$이고 $n_0 = n(U)$이다. (2)와 귀납 가정에 의해
$$
\begin{aligned}
&\langle U \rangle_{\mathrm K}(1) \\
&\ = \langle U_c^{1} \rangle_{\mathrm K}(1) + \langle U_c^{-1} \rangle_{\mathrm K}(1) \\
&\ = (-1)^{|C| - 1} \\
&\quad \cdot \bigl( (-2)^{n_1 - 1} + (-2)^{n_{-1} - 1} \bigr)
\end{aligned}
$$
이다. 같은 항목의 3에 의해 $n_1$, $n_{-1}$, $n_0$ 가운데 둘은 어떤 $l$과 같고 하나는 $l + 1$이다. 따라서
$$
\begin{aligned}
&(-2)^{n_1 - 1} + (-2)^{n_{-1} - 1} + (-2)^{n_0 - 1} \\
&\quad = (-2)^{l - 1} (1 + 1 - 2) = 0
\end{aligned}
$$
이고, 괄호 안의 합은 $-(-2)^{n_0 - 1}$이다. 이것을 넣으면 주장이 나온다. $U = D^{\flat}$일 때 $n$이 성분의 수라는 것은 같은 항목의 4이다. 대입한 값이 $0$이 아니므로 $\langle U \rangle_{\mathrm K} \ne 0$이다.

**(6)** 방향을 잊은 다이어그램과 풀기의 6을 쓴다. $h$가 $D$에서 $D'$으로의 동형이면 $s$에 $s \circ h^{-1}$을 대응시키는 함수는 상태의 집합 사이의 전단사이고 지수와 원의 개수를 지킨다. $D^{\mathsf r}$에서는 같은 상태의 원의 개수가 같다. $D^-$와 $D^{\times}$에서는 $s$에 $-s$를 대응시키는 전단사가 원의 개수를 지키고 지수의 부호를 바꾼다. $A$를 $A^{-1}$로 보내는 환 동형사상(로랑 다항식환의 6의 (ii))은 $\delta$를 $\delta$로, $A^{e(s)}$를 $A^{-e(s)}$로 보내므로
$$
\begin{aligned}
f(A^{-1}) &= \sum_s A^{-e(s)} \delta^{|sD| - 1} \\
&= \sum_s A^{e(-s)} \delta^{|(-s)D^-| - 1} \\
&= \langle D^- \rangle_{\mathrm K}
\end{aligned}
$$
이다. $D^{\times}$에서도 같다.
:::

## 예시와 반례

:::example[오른손 세잎매듭의 괄호]
[[link-diagram-examples|오른손 세잎매듭]]에서 B-풀기를 한 교차점의 개수가 $0, 1, 2, 3$인 상태는 $1, 3, 3, 1$개이고 원의 개수는 $2, 1, 2, 3$입니다. 그러므로 괄호는
$$
\begin{aligned}
&A^3 \delta + 3A + 3A^{-1}\delta + A^{-3}\delta^2 \\
&\ = (-A^5 - A) + 3A \\
&\quad + (-3A - 3A^{-3}) \\
&\quad + (A + 2A^{-3} + A^{-7}) \\
&\ = -A^5 - A^{-3} + A^{-7}
\end{aligned}
$$
입니다. $A = 1$을 넣으면 $-1$이고, (5)의 $(-1)^3 (-2)^0 = -1$과 같습니다. 교차점이 $3$개이므로 (4)가 말하는 대로 홀수 지수만 나옵니다.
:::

:::example[호프 연환의 괄호]
호프 연환 (O1+ U2+)(O2+ U1+)의 네 상태에서 원의 개수는 지수가 $2$일 때 $2$, 지수가 $0$인 두 상태에서 $1$, 지수가 $-2$일 때 $2$입니다. 괄호는 $A^2\delta + 2 + A^{-2}\delta = -A^4 - A^{-4}$입니다. $A = 1$에서의 값은 $-2$이고, 성분이 $2$개이므로 $(-1)^2(-2)^1$과 맞습니다.
:::

:::counterexample[동치인데 괄호가 다른 두 다이어그램]
O1+ U1+의 원의 개수는 A-풀기에서 $2$, B-풀기에서 $1$이므로 괄호는 $A\delta + A^{-1} = -A^3$입니다. 이 다이어그램은 R1 한 번으로 $\bigcirc$가 되지만 $\bigcirc$의 괄호는 $1$입니다. 괄호는 그대로는 불변량이 아닙니다.
:::

## 확인 질문

:::check[교차점 하나를 풀어서 다시 계산하기]
호프 연환의 괄호를 (2)로 계산해 보세요. $2$를 풀면 어떤 다이어그램이 남나요?

**답.** $2$의 부호는 $1$이므로 A-풀기가 방향대로 푸는 것입니다. $\nu(2_o\ 2_u)$는 $2_o$를 $\nu(2_u) = 1_o$로, $2_u$를 $\nu(2_o) = 1_u$로, $1_o$를 $2_u$로, $1_u$를 $2_o$로 보냅니다. $2$를 지우면 $1_o$ 다음이 $1_u$, $1_u$ 다음이 $1_o$이므로 O1+ U1+이고 괄호는 $-A^3$입니다. B-풀기 쪽 $U$에서는 원의 개수가 $1$을 A-풀기 할 때 $1$, B-풀기 할 때 $2$이므로 괄호는 $A + A^{-1}\delta = -A^{-3}$입니다. 합은 $A(-A^3) + A^{-1}(-A^{-3}) = -A^4 - A^{-4}$입니다.
:::

:::check[괄호로 성분의 수 읽기]
어떤 다이어그램의 괄호가 $-A^{-4} + 1 + A^2$입니다. 교차점의 수의 짝홀과 성분의 수를 말해 보세요.

**답.** 지수가 모두 짝수이므로 (4)와 괄호가 $0$이 아니라는 것에서 교차점의 수는 짝수입니다. 계수의 합은 $1$이고 (5)에 의해 $(-2)^{n - 1} = 1$이므로 성분은 $1$개입니다. 가상 세잎매듭 O1+ O2+ U1+ U2+의 괄호가 이것입니다.
:::
