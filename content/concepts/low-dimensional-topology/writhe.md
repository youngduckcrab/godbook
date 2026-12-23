---
title: 꼬임수
title_en: Writhe
aliases: [다이어그램의 꼬임수, 테이트 수, 부호의 합, writhe, Tait number, writhe number]
kind: theorem
field: low-dimensional-topology
msc: ["57K10"]
level: undergrad
summary: 다이어그램의 모든 교차점의 부호를 더한 정수를 꼬임수라 한다. 두 번째와 세 번째 움직임에서는 그대로이고 첫 번째 움직임에서는 지운 교차점의 부호만큼 바뀐다. 그래서 불변량이 아니며, 동치인 다이어그램으로 옮겨 어떤 정수로도 만들 수 있다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, divisibility, congruence-modulo-n, sum-over-a-finite-set, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, mirror-reverse-crossing-change, invariant-of-diagrams]
proof: full
sources:
  - ref: kauffman-knot-diagrammatics
    loc: "7.3절, p. 73 (텍스트 2674–2677줄); p. 87 (텍스트 3310줄)"
    checked: original
    note: "출처의 정의는 'The writhe is the sum of the orientation signs (±1) of the crossings of the diagram.' 이다. 출처는 이 수를 괄호 다항식을 고르는 식에 쓴다. 87쪽은 세잎매듭 다이어그램의 꼬임수가 3이라고 적는다. 예시 '다섯 다이어그램의 꼬임수' 에도 있는 값이다."
  - ref: przytycki-graphs-and-links
    loc: "V.3절, p. 40; Lemma V.3.5의 증명, p. 44"
    checked: original
    note: "출처는 줄인 교대 다이어그램에 관한 테이트의 추측들을 늘어놓는 자리에서 이 수를 'Tait(or writhe) number' 라 부르고 Tait(D), w(D), ñ(D)로 적는다. 별명 '테이트 수' 의 근거이다. 44쪽은 이 수가 두 번째, 세 번째 움직임에서 그대로이고 첫 번째 움직임에서는 1 늘거나 준다는 것을 쓴다. (2)의 (iii)과 같은 내용이다."
  - ref: polyak-reidemeister-moves
    loc: "3절의 Lemma 3.1 앞, p. 10"
    checked: original
    note: "출처는 첫 번째 움직임의 네 꼴 가운데 Ω1a, Ω1b 에서는 꼬임수가 1 늘고 Ω1c, Ω1d 에서는 1 줄며 Ω2 와 Ω3 에서는 그대로라고 적고, 이것을 움직임의 생성 집합에 관한 Lemma 3.1 에 쓴다. 진술의 (2)의 내용이 여기 있다."
  - ref: boden-karimi-sikora-adequate-links
    loc: "1절, p. 2; Corollary 10의 증명, p. 9"
    checked: original
    note: "출처도 꼬임수를 교차점의 부호의 합으로 정의하고 w(D)로 쓴다. 9쪽은 이 수를 양의 교차점의 수에서 음의 교차점의 수를 뺀 것 c_+(D) − c_-(D)로 적는다. (1)의 첫 등식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 교차점의 부호 $\varepsilon_c$, 통과, 동형은 그 항목의 것이고, $D - S$는 [[deleting-passes|교차점 지우기와 덩어리 낱말]], R1, R2, R3은 [[reidemeister-moves|라이데마이스터 움직임]], $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $D^-$, $D^{\mathsf r}$, $D^{\times S}$, $D^{\times}$는 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]], 불변량은 [[invariant-of-diagrams|불변량과 판정 방법]]의 것이다. 유한집합 위의 합 $\sum_{c \in C}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**꼬임수.** 교차점의 부호를 모두 더한 수
$$
\operatorname{wr}(D) = \sum_{c \in C} \varepsilon_c
$$
를 $D$의 **꼬임수**(writhe)라 한다. $C = \emptyset$이면 $\operatorname{wr}(D) = 0$이다. 이 이름은 가군이나 아벨군의 꼬임(torsion)과 상관없다.

다음이 성립한다.

1. (부호 세기) $C$에서 부호가 $1$인 교차점이 $n_+$개, $-1$인 교차점이 $n_-$개이면 $\operatorname{wr}(D) = n_+ - n_- = |C| - 2n_-$이다. 따라서 $\operatorname{wr}(D)$는 정수이고 $-|C| \le \operatorname{wr}(D) \le |C|$이며 $\operatorname{wr}(D) \equiv |C| \pmod 2$이다.
2. (이름 바꾸기, 지우기, 움직임)
   - (i) 동형인 두 다이어그램의 꼬임수는 같다.
   - (ii) $S \subseteq C$이면 $\operatorname{wr}(D - S) = \operatorname{wr}(D) - \sum_{c \in S} \varepsilon_c$이다.
   - (iii) $c$에 R1을 해서 $D'$을 얻으면 $\operatorname{wr}(D') = \operatorname{wr}(D) - \varepsilon_c$이다. R2나 R3으로 $D'$을 얻으면 $\operatorname{wr}(D') = \operatorname{wr}(D)$이다.
3. (R1을 쓰지 않는 동치) $D \sim E$를 주는 다이어그램의 열 가운데, 걸음마다 이름 바꾸기이거나 R2, R3이거나 이 둘을 거꾸로 한 것인 열이 있으면 $\operatorname{wr}(D) = \operatorname{wr}(E)$이다.
4. (세 조작) $\operatorname{wr}(D^-) = -\operatorname{wr}(D)$, $\operatorname{wr}(D^{\mathsf r}) = \operatorname{wr}(D)$이다. $S \subseteq C$이면 $\operatorname{wr}(D^{\times S}) = \operatorname{wr}(D) - 2\sum_{c \in S} \varepsilon_c$이고, 특히 $\operatorname{wr}(D^{\times}) = -\operatorname{wr}(D)$이다.
5. (불변량이 아니다)
   - (i) (고리 붙이기) $c \notin C$이고 $\delta \in \{1, -1\}$이면, 교차점의 집합이 $C \cup \{c\}$이고 $c$의 부호가 $\delta$이며 $c$에 R1을 해서 $D$를 얻는 다이어그램 $D^+$가 있다. $\operatorname{wr}(D^+) = \operatorname{wr}(D) + \delta$이다.
   - (ii) 모든 정수 $n$에 대하여 $D' \sim D$이고 $\operatorname{wr}(D') = n$인 다이어그램 $D'$이 있다. 따라서 꼬임수는 불변량이 아니다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. Signs $\varepsilon_c$, passes and isomorphisms are as in that entry; $D - S$, the moves R1, R2, R3, equivalence $\sim$, the diagrams $D^-$, $D^{\mathsf r}$, $D^{\times S}$, $D^{\times}$, invariants, and sums over a finite set are as in the corresponding entries.

**Writhe.** The sum of the signs of all crossings,
$$
\operatorname{wr}(D) = \sum_{c \in C} \varepsilon_c,
$$
is called the **writhe** of $D$. If $C = \emptyset$, then $\operatorname{wr}(D) = 0$. It has nothing to do with torsion in modules or abelian groups.

The following hold.

1. (Counting signs) If $C$ has $n_+$ crossings of sign $1$ and $n_-$ crossings of sign $-1$, then $\operatorname{wr}(D) = n_+ - n_- = |C| - 2n_-$. Hence $\operatorname{wr}(D)$ is an integer, $-|C| \le \operatorname{wr}(D) \le |C|$, and $\operatorname{wr}(D) \equiv |C| \pmod 2$.
2. (Renaming, deletion, moves)
   - (i) Isomorphic diagrams have the same writhe.
   - (ii) If $S \subseteq C$, then $\operatorname{wr}(D - S) = \operatorname{wr}(D) - \sum_{c \in S} \varepsilon_c$.
   - (iii) If $D'$ is obtained by R1 at $c$, then $\operatorname{wr}(D') = \operatorname{wr}(D) - \varepsilon_c$. If $D'$ is obtained by R2 or R3, then $\operatorname{wr}(D') = \operatorname{wr}(D)$.
3. (Equivalence without R1) If some sequence of diagrams showing $D \sim E$ consists only of isomorphisms, R2, R3 and the reverses of these two moves, then $\operatorname{wr}(D) = \operatorname{wr}(E)$.
4. (Three operations) $\operatorname{wr}(D^-) = -\operatorname{wr}(D)$ and $\operatorname{wr}(D^{\mathsf r}) = \operatorname{wr}(D)$. If $S \subseteq C$, then $\operatorname{wr}(D^{\times S}) = \operatorname{wr}(D) - 2\sum_{c \in S} \varepsilon_c$; in particular $\operatorname{wr}(D^{\times}) = -\operatorname{wr}(D)$.
5. (Not an invariant)
   - (i) (Adding a kink) If $c \notin C$ and $\delta \in \{1, -1\}$, there is a diagram $D^+$ whose set of crossings is $C \cup \{c\}$, in which $c$ has sign $\delta$, and from which R1 at $c$ gives $D$. We have $\operatorname{wr}(D^+) = \operatorname{wr}(D) + \delta$.
   - (ii) For every integer $n$ there is a diagram $D' \sim D$ with $\operatorname{wr}(D') = n$. Hence the writhe is not an invariant.

For the arithmetic and order of integers the proof uses the laws accepted in earlier entries, and the fact that sums and differences of integers are integers.
:::

## 직관

전화선처럼 꼬인 줄을 떠올려 봅시다. 줄을 한 번 비틀면 작은 고리가 하나 생기고, 비튼 방향에 따라 교차점의 부호가 $1$이거나 $-1$입니다. 꼬임수는 이런 비틀림을 방향까지 넣어 센 것입니다. 오른쪽으로 다섯 번, 왼쪽으로 두 번이면 $3$입니다.

두 가닥을 겹쳤다가 떼는 R2에서는 부호가 반대인 교차점 둘이 함께 생기고 사라지므로 합이 그대로입니다. 세 가닥의 세모를 미는 R3에서는 통과의 차례만 바뀌고 교차점과 부호는 그대로입니다. 그런데 고리 하나를 펴는 R1에서는 교차점 하나가 혼자 사라집니다. 그 부호를 상쇄해 줄 짝이 없으므로 합이 바뀝니다.

불변량이 아닌 수를 왜 정의할까요? 바뀌는 방식을 정확히 알기 때문입니다. R1에서만, 그것도 꼭 $1$만큼 바뀝니다. 다른 어떤 양도 R1에서만 정해진 방식으로 바뀐다면, 꼬임수를 곁들여 그 변화를 지울 수 있습니다.

## 증명

:::idea
교차점의 집합과 부호만 보면 되므로 다음 통과의 치환은 거의 쓰이지 않는다. R2의 조건에 부호가 반대라는 말이 있는 것이 (2)의 핵심이다. (5)는 덩어리 표시에서 통과 하나 뒤에 새 교차점의 두 통과를 끼워 넣는다.
:::

:::hint
(5)의 (i)에서 $C \ne \emptyset$이면 통과 $p$ 하나를 골라 덩어리 $p$를 $p\,c_o c_u$로 바꾸어 보세요. $C = \emptyset$이면 교차점 없는 원 하나를 O$c$ U$c$로 바꿉니다.
:::

:::proof
**(1)** 부호가 $1$인 교차점의 집합과 $-1$인 교차점의 집합은 서로소이고 합집합이 $C$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 5의 (i)과 4의 (iv)에 의해 $\operatorname{wr}(D) = n_+ \cdot 1 + n_- \cdot (-1) = n_+ - n_-$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $n_+ + n_- = |C|$이므로 $n_+ - n_- = |C| - 2n_-$이다. $n_+, n_-$는 $0$ 이상의 정수이므로 $-(n_+ + n_-) \le n_+ - n_- \le n_+ + n_-$이고, $\operatorname{wr}(D) - |C| = -2n_-$는 $2$의 배수이다. [[congruence-modulo-n|합동]]의 정의에 의해 $\operatorname{wr}(D) \equiv |C| \pmod 2$이다. $C = \emptyset$이면 모두 $0$이다.

**(2)** (i) $h : C \to C'$이 동형이면 $\varepsilon'_{h(c)} = \varepsilon_c$이다. 유한집합 위의 합의 3에 의해 $\sum_{c \in C} \varepsilon'_{h(c)} = \sum_{c' \in C'} \varepsilon'_{c'}$이므로 두 꼬임수가 같다.

(ii) $D - S$의 교차점은 $C - S$이고 부호는 $\varepsilon$의 제한이다. 유한집합 위의 합의 5의 (ii)에서 나온다.

(iii) R1의 결과는 $D - \{c\}$이므로 (ii)와 유한집합 위의 합의 1의 (iii)에서 나온다. R2의 결과는 $\varepsilon_a = -\varepsilon_b$, $a \ne b$인 $D - \{a, b\}$이고, 빠지는 합이 $\varepsilon_a + \varepsilon_b = 0$이다. R3은 $C$와 $\varepsilon$을 바꾸지 않는다.

**(3)** (2)의 (i)과 (iii)에 의해 열의 이웃한 두 항의 꼬임수가 늘 같다. 거꾸로 하는 움직임에서도 두 다이어그램은 같은 두 개이다. 열의 길이에 대한 [[mathematical-induction|귀납법]]으로 양 끝의 꼬임수가 같다.

**(4)** $D^-$의 부호는 $-\varepsilon_c$이고 $D^{\mathsf r}$의 부호는 $\varepsilon_c$이므로 유한집합 위의 합의 4의 (i)에서 나온다. $D^{\times S}$의 부호는 $c \in S$에서 $-\varepsilon_c$, $c \in C - S$에서 $\varepsilon_c$이므로, 유한집합 위의 합의 5의 (ii)와 4의 (i)에 의해
$$
\begin{aligned}
\operatorname{wr}(D^{\times S}) &= -\sum_{c \in S} \varepsilon_c + \sum_{c \in C - S} \varepsilon_c \\
&= \operatorname{wr}(D) - 2\sum_{c \in S} \varepsilon_c
\end{aligned}
$$
이다. $S = C$이면 $\operatorname{wr}(D) - 2\operatorname{wr}(D) = -\operatorname{wr}(D)$이다.

**(5)** (i) (교차점이 있을 때) $C \ne \emptyset$이라 하자. 통과 $p \in P_C$를 하나 정한다. 통과 하나씩을 덩어리로 하는 $(r)_{r \in P_C}$와 $\rho = \nu$는 $\nu$의 덩어리 표시이다. 덩어리 $p$만 $p\,c_o c_u$로 바꾸면 $P_{C \cup \{c\}}$의 모든 통과가 전체에서 꼭 한 번씩 나온다. [[deleting-passes|교차점 지우기와 덩어리 낱말]]의 4의 (ii)에 의해 이것과 같은 $\rho$를 덩어리 표시로 갖는 $\nu^+ \in S_{P_{C \cup \{c\}}}$가 있다. $\varepsilon$에 $c$의 부호 $\delta$를 더한 것을 $\varepsilon^+$라 하고 $D^+ = (C \cup \{c\}, \varepsilon^+, \nu^+, k)$로 둔다.

$\nu^+(c_o) = c_u$이므로 $c$에 R1을 할 수 있다. $c$의 통과를 지우면 덩어리는 다시 통과 하나씩이고 비는 것이 없으므로, 같은 항목의 4의 (iii)에 의해 $D^+ - \{c\}$의 교차점 없는 원의 개수는 $k$이고 다음 통과의 치환은 $(r)_{r \in P_C}$와 $\rho = \nu$를 덩어리 표시로 갖는다. 4의 (ii)의 유일성에 의해 그 치환은 $\nu$이다. 따라서 $D^+ - \{c\} = D$이다.

(교차점이 없을 때) $C = \emptyset$이면 $k \ge 1$이다. $D^+$를 교차점이 $c$ 하나이고 부호가 $\delta$, $\nu^+$가 $c_o$와 $c_u$를 맞바꾸는 치환, 교차점 없는 원의 개수가 $k - 1$인 다이어그램이라 하자. $c$에 R1을 할 수 있고, 궤도 $\{c_o, c_u\}$가 통째로 지워지므로 $D^+ - \{c\}$는 교차점이 없고 원이 $(k - 1) + 1 = k$개인 다이어그램, 곧 $D$이다.

두 경우 모두 (2)의 (iii)에 의해 $\operatorname{wr}(D) = \operatorname{wr}(D^+) - \delta$이다.

(ii) $n \ge \operatorname{wr}(D)$이면 $\delta = 1$로, 아니면 $\delta = -1$로 두고 (i)을 $|n - \operatorname{wr}(D)|$번 되풀이한다. $C$는 유한집합이므로 $C$에 들지 않는 정수가 있어 새 교차점의 이름으로 쓸 수 있다($|C| + 1$개의 정수 $1, \dots, |C| + 1$이 모두 $C$에 들면 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $|C| + 1 \le |C|$가 되어 모순이다). 한 번 할 때마다 R1을 거꾸로 한 것이므로 동치이고, 꼬임수가 $n$ 쪽으로 $1$씩 움직인다. $n = 0$과 $n = 1$로 두면 동치이면서 꼬임수가 다른 두 다이어그램을 얻으므로 꼬임수는 불변량이 아니다.
:::

## 예시와 반례

:::example[다섯 다이어그램의 꼬임수]
[[link-diagram-examples|다이어그램의 예]]의 다섯 다이어그램에서 부호를 더하면 다음과 같습니다.

| 다이어그램 | 교차점의 수 | 꼬임수 |
|---|---|---|
| 오른손 세잎매듭 | $3$ | $3$ |
| 8자 매듭 | $4$ | $0$ |
| 호프 연환 | $2$ | $2$ |
| 가상 세잎매듭 | $2$ | $2$ |
| 가상 호프 연환 | $1$ | $1$ |

어느 줄에서나 교차점의 수와 꼬임수는 둘 다 짝수이거나 둘 다 홀수입니다. 오른손 세잎매듭의 거울상, 곧 왼손 세잎매듭의 다이어그램은 꼬임수가 $-3$입니다.
:::

:::example[꼬임수가 0인 세잎매듭의 다이어그램]
오른손 세잎매듭의 코드 끝에 부호가 −인 고리 셋을 붙이면

> O1+ U2+ O3+ U1+ O2+ U3+ O4− U4− O5− U5− O6− U6−

입니다. 6, 5, 4에 차례로 R1을 하면 원래의 다이어그램이므로 둘은 동치인데, 이 다이어그램의 꼬임수는 $3 - 3 = 0$입니다.
:::

:::counterexample[꼬임수가 3이므로 풀리지 않는다는 논법]
오른손 세잎매듭의 다이어그램은 꼬임수가 $3$이고 $\bigcirc$는 $0$입니다. 여기서 둘이 동치가 아니라고 결론지을 수는 없습니다. O1+ U1+ O2+ U2+ O3+ U3+도 꼬임수가 $3$이지만 R1을 세 번 하면 $\bigcirc$가 됩니다. (3)이 말해 주는 것은 R1을 쓰지 않고는 세잎매듭의 다이어그램에서 $\bigcirc$로 갈 수 없다는 것뿐입니다.
:::

## 확인 질문

:::check[R1을 몇 번 해야 할까]
꼬임수가 $5$인 다이어그램 $D$와 $1$인 다이어그램 $E$가 동치라고 합시다. $D$에서 $E$로 가는 열에는 R1이나 그 거꾸로가 적어도 몇 번 나오나요?

**답.** 적어도 네 번입니다. (2)에 의해 이름 바꾸기, R2, R3에서는 꼬임수가 그대로이고 R1이나 그 거꾸로 한 번에 꼭 $1$씩 바뀌므로, $5$에서 $1$로 가려면 네 번 이상 나와야 합니다.
:::

:::check[R2에서 부호의 조건]
R2의 정의에서 $\varepsilon_a = -\varepsilon_b$라는 조건을 빼면 이 항목의 어느 결론이 무너지나요?

**답.** (2)의 (iii) 가운데 R2에서 꼬임수가 그대로라는 말과 (3)이 무너집니다. 가상 세잎매듭의 다이어그램 O1+ O2+ U1+ U2+에서 부호를 보지 않고 1과 2를 지우면 꼬임수가 $2$에서 $0$이 됩니다.
:::
