---
title: 행렬식과 자명하지 않은 색칠
title_en: The Determinant Detects Nontrivial Colorings
aliases: [자명하지 않은 색칠의 판정, 소수 p와 p-색칠, 색칠이 있을 조건, criterion for nontrivial colorings, p-colorability and determinant]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K14"]
level: undergrad
summary: 자명하지 않은 n-색칠이 있는 것은 n과 다이어그램의 행렬식이 1보다 큰 공약수를 가질 때이다. 행렬식이 1이면 어떤 n으로도 자명한 색칠뿐이다. 색칠의 수는 행렬식을 정하지만, 행렬식이 같아도 색칠의 수는 다를 수 있다.
requires: [function, number-of-elements-is-unique, integers-modulo-n, prime-number, greatest-common-divisor, euclids-lemma, prime-factorization-exists, finite-product, link-diagram, link-diagram-examples, equivalence-of-link-diagrams, invariant-of-diagrams, fox-coloring, quandle-coloring, colorings-are-invariant, tricoloring-examples, coloring-matrix-and-module, determinant-of-a-link-diagram]
proof: full
sources:
  - ref: przytycki-3-coloring
    loc: "Exercise 1.3과 Lemma 1.5 (a), p. 4; Lemma 2.2 (d)와 (e), p. 11; Lemma 3.2 (b), p. 16; Corollary 3.12, p. 20"
    checked: original
    note: "Lemma 3.2 (b)는 색칠 가군과 ℤ_n 의 텐서곱이 n-색칠의 군이라고 적는다. (1)–(5)는 그 관계와 유한생성 아벨군의 구조에서 이 사이트가 끌어낸 것이다. 소수 n 에서 색칠의 수가 n 의 거듭제곱이라는 (2)의 부분은 Lemma 2.2 (d)에 있다. (6)의 코드가 길이 12인 다이어그램은 세잎매듭 둘의 연결합이다. 그 3-색칠의 수 27은 연결합에서 색칠의 수를 셈하는 Lemma 1.5 (a)와 Lemma 2.2 (e)의 공식으로도 나오고, 세잎매듭과 그 거울상의 연결합의 3-색칠의 수를 묻는 Exercise 1.3 과 같은 발상이다. Corollary 3.12 는 어떤 아벨군에서 ℤ_n 으로 가는 준동형 하나마다 n-색칠이 n 개씩 있고 자명한 준동형에는 자명한 색칠 n 개가 맞는다고 적는다. n-색칠의 수가 n 과 준동형의 수의 곱이라는 뜻이고, (4)의 n · dt(D)도 그런 곱의 꼴이다."
  - ref: przytycki-trieste-look
    loc: "Exercise 1.6, p. 10; Proposition 1.8 (ii), p. 11; Lemma 2.3 (a)와 (b), p. 22; Example 2.4, p. 23"
    checked: original
    note: "출처는 k-색칠의 군이 ℤ_k 몇 개의 직합의 부분군이라고 적고 8자 매듭의 5-색칠이 25개, 매듭 5_2 의 7-색칠이 49개라고 한다. Proposition 1.8 (ii)와 Lemma 2.3 (b)는 연결합의 색칠의 수에 관한 공식이고, (6)의 27이 그 공식과 맞는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D$가 [[link-diagram|연환 다이어그램]]이고 $n$이 자연수라 하자. $\operatorname{Fox}_n(D)$와 자명하지 않은 색칠은 [[fox-coloring|폭스 n-색칠]], $\operatorname{dt}(D)$는 [[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 것이고, $\operatorname{CM}(D)$와 수 $r$, $d_1, \dots, d_s$는 [[coloring-matrix-and-module|색칠 행렬과 색칠 가군]]의 (5)의 것이다. $\gcd(n, 0) = n$이다.

1. (판정) $D$에 자명하지 않은 $n$-색칠이 있는 것은 정확히 $\gcd(n, \operatorname{dt}(D)) > 1$일 때이다.
2. (소수) $p$가 [[prime-number|소수]]라 하자. $D$에 자명하지 않은 $p$-색칠이 있는 것은 정확히 $p \mid \operatorname{dt}(D)$일 때이다. $d_1, \dots, d_s$ 가운데 $p$의 배수인 것의 개수를 $a$라 하면 $|\operatorname{Fox}_p(D)| = p^{r+a}$이다.
3. (행렬식이 1일 때) 다음 세 조건은 같은 조건이다.
   - (ㄱ) $\operatorname{dt}(D) = 1$이다.
   - (ㄴ) 모든 자연수 $m$에서 $D$의 $m$-색칠은 자명한 것뿐이다.
   - (ㄷ) $\operatorname{CM}(D) \cong \mathbb{Z}$이다.
4. (개수의 범위) $\operatorname{dt}(D) \ge 1$이면 $|\operatorname{Fox}_n(D)|$는 $n \cdot \operatorname{dt}(D)$의 약수이고, $\operatorname{dt}(D) \mid n$이면 $|\operatorname{Fox}_n(D)| = n \cdot \operatorname{dt}(D)$이다. $\operatorname{dt}(D) = 0$이면 $|\operatorname{Fox}_n(D)| \ge n^2$이다.
5. (색칠의 수가 행렬식을 정한다) $E$가 다이어그램이고 모든 자연수 $m$에서 $|\operatorname{Fox}_m(D)| = |\operatorname{Fox}_m(E)|$이면 $\operatorname{dt}(D) = \operatorname{dt}(E)$이다.
6. (행렬식은 색칠의 수를 정하지 않는다) 행렬식이 둘 다 $9$이고, $3$-색칠이 하나는 $27$개, 다른 하나는 $9$개인 두 매듭 다이어그램이 있다. 이 두 다이어그램은 동치가 아니다.
:::

:::english
Let $D$ be a link diagram and $n$ a natural number. $\operatorname{Fox}_n(D)$ and nontrivial colorings are as in the entry on Fox $n$-colorings, $\operatorname{dt}(D)$ as in the entry on the determinant of a diagram, and $\operatorname{CM}(D)$ and the numbers $r$, $d_1, \dots, d_s$ as in (5) of the entry on the coloring matrix and coloring module. We have $\gcd(n, 0) = n$.

1. (Test) $D$ has a nontrivial $n$-coloring exactly when $\gcd(n, \operatorname{dt}(D)) > 1$.
2. (Primes) Let $p$ be a prime. $D$ has a nontrivial $p$-coloring exactly when $p \mid \operatorname{dt}(D)$. If $a$ is the number of those among $d_1, \dots, d_s$ that are multiples of $p$, then $|\operatorname{Fox}_p(D)| = p^{r+a}$.
3. (When the determinant is 1) The following three conditions are the same condition.
   - (ㄱ) $\operatorname{dt}(D) = 1$.
   - (ㄴ) For every natural number $m$, the only $m$-colorings of $D$ are the trivial ones.
   - (ㄷ) $\operatorname{CM}(D) \cong \mathbb{Z}$.
4. (Range of the number) If $\operatorname{dt}(D) \ge 1$, then $|\operatorname{Fox}_n(D)|$ is a divisor of $n \cdot \operatorname{dt}(D)$, and if $\operatorname{dt}(D) \mid n$, then $|\operatorname{Fox}_n(D)| = n \cdot \operatorname{dt}(D)$. If $\operatorname{dt}(D) = 0$, then $|\operatorname{Fox}_n(D)| \ge n^2$.
5. (The numbers of colorings determine the determinant) If $E$ is a diagram and $|\operatorname{Fox}_m(D)| = |\operatorname{Fox}_m(E)|$ for every natural number $m$, then $\operatorname{dt}(D) = \operatorname{dt}(E)$.
6. (The determinant does not determine the numbers of colorings) There are two knot diagrams, both with determinant $9$, of which one has $27$ $3$-colorings and the other has $9$. These two diagrams are not equivalent.
:::

## 직관

세잎매듭은 $n$이 $3$의 배수일 때만, 8자 매듭은 $5$의 배수일 때만 자명하지 않게 칠할 수 있었습니다. 두 매듭의 행렬식이 $3$과 $5$이니 규칙이 보입니다. $n$과 행렬식이 $1$보다 큰 공약수를 나누어 갖기만 하면 자명하지 않은 색칠이 있습니다.

까닭은 색칠의 연립방정식에 있습니다. 뻔한 해를 빼고 나면 방정식은 $d_1 w_1 = 0$, $d_2 w_2 = 0$, …처럼 서로 떨어진 꼴로 풀립니다. $\mathbb{Z}_n$에서 $d_i w = 0$에 $0$이 아닌 해가 있으려면 $d_i$와 $n$이 $1$보다 큰 공약수를 가져야 합니다. 행렬식은 $d_i$들의 곱이므로, 그런 $d_i$가 하나라도 있는지를 행렬식 하나로 알 수 있습니다. 그러나 곱만 보아서는 $9$가 $9$ 하나인지 $3$이 둘인지 알 수 없습니다. (6)이 그 차이를 보여 줍니다.

## 증명

:::idea
색칠의 수를 $n^r$과 최대공약수들의 곱으로 적은 식에서 모두 읽는다. (6)은 세잎매듭의 코드 둘을 이어 붙인 다이어그램과 교차점이 9개인 다이어그램을 견준다.
:::

:::hint
(5)에서 $\operatorname{dt}(D) \ge 1$이면 $\frac{1}{n}|\operatorname{Fox}_n(D)|$의 값 가운데 가장 큰 것이 무엇인지 (4)로 알아보세요.
:::

:::proof
색칠 행렬과 색칠 가군의 8에 의해
$$
\begin{aligned}
&|\operatorname{Fox}_n(D)| \\
&\quad = n^r \gcd(n, d_1) \cdots \gcd(n, d_s)
\end{aligned}
$$
이다. 이것을 (가)라 하자. $r \ge 1$이다.

**(1)** 폭스 n-색칠의 2에 의해 자명하지 않은 $n$-색칠이 있는 것은 $|\operatorname{Fox}_n(D)| > n$인 것과 같다. $n = 1$이면 두 조건이 모두 거짓이다. $n \ge 2$라 하자. $r \ge 2$이면 (가)에서 $|\operatorname{Fox}_n(D)| \ge n^2 > n$이고, $\operatorname{dt}(D) = 0$이므로 $\gcd(n, 0) = n > 1$이다. 두 조건이 모두 참이다. $r = 1$이면 (가)에 의해 앞의 조건은 어떤 $i$에서 $\gcd(n, d_i) > 1$이라는 것이다. $d_i \mid \operatorname{dt}(D)$이므로 그러면 $\gcd(n, \operatorname{dt}(D)) > 1$이다. 거꾸로 $\gcd(n, \operatorname{dt}(D)) > 1$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $n$과 $\operatorname{dt}(D)$를 모두 나누는 소수 $p$가 있다. $p \ge 2$이므로 $s \ge 1$이고, [[euclids-lemma|유클리드 보조정리]]의 2에 의해 어떤 $i$에서 $p \mid d_i$이다. 따라서 $\gcd(n, d_i) \ge p > 1$이다.

**(2)** 소수 $p$의 양의 약수는 $1$과 $p$뿐이므로 정수 $a'$에서 $\gcd(p, a')$은 $p \mid a'$이면 $p$, 아니면 $1$이다. 앞 문장은 (1)이고 뒤 문장은 (가)이다.

**(3)** (ㄱ)이면 (1)에 의해 (ㄴ)이다. (ㄱ)이 아니면 $\operatorname{dt}(D) = 0$이거나 $\operatorname{dt}(D) \ge 2$이다. 앞의 경우 $m = 2$, 뒤의 경우 $m = \operatorname{dt}(D)$로 두면 (1)에 의해 자명하지 않은 $m$-색칠이 있으므로 (ㄴ)이 아니다. $2$ 이상인 정수들의 곱이 $1$일 수 없으므로 (ㄱ)은 $r = 1$, $s = 0$이라는 것과 같고, 색칠 행렬과 색칠 가군의 5의 유일성에 의해 이것은 (ㄷ)과 같다.

**(4)** $\operatorname{dt}(D) \ge 1$이면 $r = 1$이다. $\gcd(n, d_i)$는 $d_i$의 약수이므로 (가)의 오른쪽은 $n d_1 \cdots d_s = n \cdot \operatorname{dt}(D)$의 약수이다. $\operatorname{dt}(D) \mid n$이면 모든 $i$에서 $d_i \mid n$이므로 $\gcd(n, d_i) = d_i$이고 등식이 성립한다. $\operatorname{dt}(D) = 0$이면 $r \ge 2$이고 (가)에서 $|\operatorname{Fox}_n(D)| \ge n^2$이다.

**(5)** $\operatorname{dt}(D) \ge 1$이면 (4)에 의해 모든 $m$에서 $|\operatorname{Fox}_m(D)| \le m \cdot \operatorname{dt}(D)$이고 $m = \operatorname{dt}(D)$에서 등식이 성립한다. $\operatorname{dt}(D) = 0$이면 모든 $m$에서 $|\operatorname{Fox}_m(D)| \ge m \cdot m$이다. 그러므로 $\operatorname{dt}(D)$는 색칠의 수만으로 다음과 같이 정해진다. 모든 $m$에서 $|\operatorname{Fox}_m(D)| \le mb$인 정수 $b$가 있으면 $\operatorname{dt}(D)$는 그런 $b$ 가운데 가장 작은 것이고, 그런 $b$가 없으면 $\operatorname{dt}(D) = 0$이다. $E$에서도 같으므로 두 행렬식이 같다.

**(6)** 다이어그램의 행렬식의 7의 $T_9$는 매듭 다이어그램이고 $\operatorname{dt}(T_9) = 9$이며, $\operatorname{CM}(T_9) \cong \mathbb{Z}/9\mathbb{Z} \oplus \mathbb{Z}$이므로 (가)에 의해 $|\operatorname{Fox}_3(T_9)| = 3 \cdot 3 = 9$이다.

$D$를 코드가 다음과 같은 매듭 다이어그램이라 하자.

> O1+ U2+ O3+ U1+ O2+ U3+ O4+ U5+ O6+ U4+ O5+ U6+

아벨군 $A$의 $\operatorname{Di}(A)$-색칠을 구하자. 위 통과 $1_o$, $3_o$, $2_o$, $4_o$, $6_o$, $5_o$로 들어오는 변과 나가는 변의 색을 차례로 $x$, $y$, $z$, $x'$, $y'$, $z'$이라 하면 (위 가닥)의 조건이 모두 들어갔고, 아래 통과 $2_u$, $1_u$, $3_u$, $5_u$, $4_u$, $6_u$의 조건은 차례로 다음과 같다.
$$
\begin{aligned}
&x + y = 2z, \quad y + z = 2x, \\
&z + x' = 2y, \quad x' + y' = 2z', \\
&y' + z' = 2x', \quad z' + x = 2y'
\end{aligned}
$$
$d = y - x$로 두면 둘째 식에서 $z = x - d$이고, 첫째 식은 $3d = 0$이 된다. 셋째 식은 $x' = 2(x + d) - (x - d) = x + 3d = x$가 된다. $d' = y' - x'$로 두면 다섯째 식에서 $z' = x - d'$이고, 넷째 식은 $3d' = 0$이 된다. 여섯째 식은 $2x - d' = 2x + 2d'$이므로 $3d' = 0$과 같다. 따라서 색칠은 $3d = 0$, $3d' = 0$인 $x, d, d' \in A$와 하나씩 짝지어진다.

$N = \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}$에서 $x_0 = (3\mathbb{Z}, 3\mathbb{Z}, 1)$, $d_0 = (1 + 3\mathbb{Z}, 3\mathbb{Z}, 0)$, $d'_0 = (3\mathbb{Z}, 1 + 3\mathbb{Z}, 0)$으로 만든 색칠을 $v$라 하자. $3d = 3d' = 0$인 $x, d, d' \in A$마다 $x_0$, $d_0$, $d'_0$을 $x$, $d$, $d'$으로 보내는 준동형 $N \to A$가 꼭 하나 있으므로, 색칠 행렬과 색칠 가군의 2에 의해 $\operatorname{CM}(D) \cong N = \mathcal{Z}(3, 3; 1)$이다. 따라서 $\operatorname{dt}(D) = 9$이고 (가)에 의해 $|\operatorname{Fox}_3(D)| = 3 \cdot 3 \cdot 3 = 27$이다.

[[colorings-are-invariant|색칠의 수는 불변량이다]]의 3과 [[invariant-of-diagrams|불변량과 판정 방법]]의 2에 의해 $D$와 $T_9$는 동치가 아니다.
:::

## 예시와 반례

:::example[세잎매듭과 8자 매듭을 행렬식으로 다시 보기]
오른손 세잎매듭의 행렬식은 $3$이므로 (1)에 의해 자명하지 않은 $n$-색칠이 있는 것은 $\gcd(n, 3) > 1$, 곧 $3 \mid n$일 때입니다. 8자 매듭의 행렬식은 $5$이므로 $5 \mid n$일 때입니다. 다섯 다이어그램을 하나씩 풀어 얻었던 결과가 행렬식 하나에서 나옵니다.
:::

:::example[행렬식이 15인 매듭]
$T_{15}$의 행렬식은 $15 = 3 \cdot 5$입니다. (2)에 의해 자명하지 않은 $p$-색칠이 있는 소수 $p$는 $3$과 $5$뿐입니다. $7$-색칠은 자명한 $7$개뿐입니다. 소수가 아닌 $n = 14$에서도 $\gcd(14, 15) = 1$이므로 자명한 $14$개뿐이고, $n = 6$에서는 $\gcd(6, 15) = 3$이므로 $6 \cdot 3 = 18$개입니다.
:::

:::counterexample[행렬식이 1이 아니어도 자명한 색칠뿐인 n이 있다]
(3)의 (ㄴ)은 모든 $m$에 관한 말입니다. 8자 매듭은 $2$-, $3$-, $4$-색칠이 모두 자명하지만 행렬식은 $5$입니다. 작은 $n$ 몇 개를 확인한 것으로 행렬식이 $1$이라고 할 수는 없습니다.
:::

:::counterexample[행렬식도 퀀들 색칠도 답하지 못하는 다이어그램]
가상 세잎매듭의 행렬식은 $1$이고, (3)에 의해 폭스 색칠은 어느 $n$에서도 자명한 것뿐입니다. 퀀들 색칠의 예시에서 본 것처럼 이 다이어그램은 다른 어떤 퀀들로도 상수 색칠뿐입니다. 색칠만으로는 이 다이어그램이 $\bigcirc$와 동치인지 알 수 없습니다.
:::

## 확인 질문

:::check[행렬식이 0인 다이어그램]
$\bigcirc\bigcirc$의 행렬식은 $0$입니다. (1)은 $n = 1$과 $n = 7$에서 무엇을 말하나요?

**답.** $\gcd(1, 0) = 1$이므로 $1$-색칠은 자명한 것뿐입니다. $\gcd(7, 0) = 7$이므로 자명하지 않은 $7$-색칠이 있습니다. 실제로 두 원을 다른 색으로 칠하면 됩니다. $7$-색칠은 모두 $49$개입니다.
:::

:::check[행렬식 9에서 9-색칠]
(6)의 두 다이어그램의 $9$-색칠은 각각 몇 개인가요?

**답.** (4)에서 $\operatorname{dt} = 9$가 $9$를 나누므로 둘 다 $9 \cdot 9 = 81$개입니다. $9$-색칠의 수로는 둘을 가를 수 없고 $3$-색칠의 수로는 가를 수 있습니다. $n$이 클수록 잘 가르는 것은 아닙니다.
:::

:::check[모든 n에서 색칠의 수를 알 때]
어떤 매듭 다이어그램의 $n$-색칠의 수가 모든 $n$에서 $n \cdot \gcd(n, 21)$입니다. 행렬식은 얼마인가요?

**답.** $21$입니다. $n$으로 나눈 값 $\gcd(n, 21)$ 가운데 가장 큰 것이 행렬식입니다.
:::
