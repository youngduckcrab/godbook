---
title: 해밍 공의 원소의 개수
title_en: Size of a Hamming Ball
aliases: [해밍 공, 해밍 공의 크기, 반지름이 t 인 해밍 공, Hamming ball, size of a Hamming ball, volume of a Hamming ball]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B65"]
level: undergrad
summary: 원소가 q 개인 유한체 F 위의 F^n 에서 단어 x 와의 해밍 거리가 정확히 i 인 단어는 C(n, i)(q − 1)^i 개이고, 거리가 t 이하인 단어 전체, 곧 중심이 x 이고 반지름이 t 인 해밍 공은 i = 0 부터 t 까지의 이 수의 합만큼 원소를 갖는다. t ≥ n 이면 해밍 공은 F^n 전체이고, t ≥ 1 이면 해밍 공간의 닫힌 공과 같은 집합이다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, prime-power-divisors, finite-sums-in-a-ring, sum-over-a-finite-set, binomial-coefficient, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, metric-space, open-ball, field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, order-of-a-finite-field, hamming-distance, hamming-weight, block-code-and-minimum-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4 와 Table 8.5, p.94; Maximum-Likelihood Decoding 소절, Theorem 8.7 의 증명, p.95"
    checked: original
    note: "Theorem 8.7 의 증명은 이진 n-튜플을 보낼 때 정확히 k 자리에서 오류가 나는 경우를 세며 'The number of possible error patterns with exactly k errors occurring is equal to' n!/(k!(n − k)!) 라고 적는다. 이진에서 오류가 난 자리의 집합이 받은 단어를 정하므로, 이것은 이 항목의 (1)에서 q = 2 인 경우와 같은 셈이다. Table 8.5 는 길이 3 인 이진 단어 여덟 개마다 000 과 111 까지의 거리를 적는다. 표에서 000 까지의 거리가 1 이하인 단어는 000, 001, 010, 100 의 넷이고, 이것은 (4)의 1 + n(q − 1) 에서 n = 3, q = 2 인 경우이다. 출처는 거리가 t 이하인 단어 전체의 집합에 이름을 붙이지 않고 그 원소의 개수를 진술하지 않는다(책 전체에서 'sphere', 'ball', 'radius', 'packing' 을 찾았고 8장과 22장의 연습문제를 읽었다. 'sphere' 와 'packing' 은 참고문헌 제목에만 있고 'radius' 는 21장의 원에만 있다). 이 항목은 Theorem 8.7 이 증명 없이 쓰는 셈(오류의 자리를 고르는 방법의 수)을 아무 유한체에서 섬유로 나누어 세기로 증명하고, 0 이 아닌 값을 놓는 (q − 1)^i 가지를 함께 센다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.2절 Background, S_e(x) 의 정의와 Theorem 1.1, p.3; 1.3.3절 Perfect codes and designs 의 Example 1.12, p.14; 1.7절 Exercises 의 (7)과 그 풀이, p.25–26"
    checked: original
    note: "출처는 1.2절에서 부호어 x 를 중심으로 하는 반지름 e 인 'sphere (or ball)' S_e(x) := {y ∈ F^n | d(x, y) ≤ e} 를 정의한다. 이것은 이 항목의 해밍 공에서 중심을 부호어로 둔 것과 같은 집합이다. 출처는 'Counting the number of codewords in a sphere of radius e yields to the subsequent sphere packing (or Hamming) Bound' 라고 적고 Theorem 1.1 의 왼쪽에 합 Σ_{i=0}^{e} C(n, i)(q − 1)^i 을 쓴다. 그 셈 자체는 증명 없이 쓰이고, 이 항목의 (2)가 그 셈이다. 1.7절 Exercises (7)은 Theorem 1.1 의 증명을 연습문제로 두고, 그 풀이(26쪽)도 그 합이 'counts the number of words in a sphere of radius e' 라고만 적는다. Example 1.12(14쪽)는 S_1(x) = 1 + n(q − 1) = q^m 이라고 적는데(출처는 집합과 그 원소의 개수를 같은 기호로 쓴다), 이것이 (4)의 반지름 1 인 경우이고, 예시 '길이 7인 이진 단어의 해밍 공' 의 반지름 1 인 해밍 공의 원소 8 개는 그 식에서 q = 2, m = 3 인 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, $F^n$의 원소의 좌표, $|C|$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$와 해밍 공간은 [[hamming-distance|해밍 거리]]의 것이며, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이다. 이항계수 $C(n, i)$는 [[binomial-coefficient|이항계수]]의 것이고, $\{0, \dots, t\}$와 합 $\sum_{i=0}^{t}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]와 [[finite-sums-in-a-ring|환의 유한 합]]의 것으로 덧셈군 $(\mathbb{Z}, +)$에서의 합이다. 정수의 거듭제곱 $a^i$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 거리공간의 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]]의 것이다.

**해밍 공.** $F$가 유한체, $n$이 자연수, $x \in F^n$이고 $t$가 $0$ 이상인 정수일 때 $F^n$의 부분집합
$$
\{y \in F^n : d_{\mathrm{H}}(x, y) \le t\}
$$
를 **중심이 $x$이고 반지름이 $t$인 해밍 공**(Hamming ball of radius $t$ centered at $x$)이라 한다. 이 강의는 해밍 공에 기호를 두지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $x \in F^n$이다.

1. (거리가 정확히 $i$인 단어) $i$가 $0$ 이상인 정수이면 $\{y \in F^n : d_{\mathrm{H}}(x, y) = i\}$는 원소를 $C(n, i)(q - 1)^i$개 갖는 유한집합이다. 특히 $i > n$이면 이 집합은 공집합이다.
2. (해밍 공의 원소의 개수) $t$가 $0$ 이상인 정수이면 중심이 $x$이고 반지름이 $t$인 해밍 공은 유한집합이고, 원소를
   $$
   \sum_{i=0}^{t} C(n, i)(q - 1)^i
   $$
   개 갖는다. 이 수는 $x$에 기대지 않는다.
3. (반지름이 $n$ 이상) $t \ge n$이면 중심이 $x$이고 반지름이 $t$인 해밍 공은 $F^n$ 전체이고, 따라서
   $$
   \sum_{i=0}^{t} C(n, i)(q - 1)^i = q^n
   $$
   이다.
4. (반지름이 $0$과 $1$) 반지름이 $0$인 해밍 공은 $\{x\}$이고 원소가 $1$개이다. 반지름이 $1$인 해밍 공은 원소를 $1 + n(q - 1)$개 갖는다.
5. (단조성) $x$는 반지름이 $t$인 모든 해밍 공에 속한다. $0 \le t \le t'$인 정수 $t$, $t'$에 대하여 중심이 $x$이고 반지름이 $t$인 해밍 공은 중심이 $x$이고 반지름이 $t'$인 해밍 공의 부분집합이고, 따라서
   $$
   \begin{aligned}
   &\sum_{i=0}^{t} C(n, i)(q - 1)^i \\
   &\quad \le \sum_{i=0}^{t'} C(n, i)(q - 1)^i
   \end{aligned}
   $$
   이다.
6. (닫힌 공) $t \ge 1$이면 중심이 $x$이고 반지름이 $t$인 해밍 공은 해밍 공간 $(F^n, d_{\mathrm{H}})$에서 중심이 $x$이고 반지름이 $t$인 닫힌 공 $C(x, t)$와 같은 집합이다.
:::

:::english
Finite fields, coordinates of elements of $F^n$ and $|C|$ are as in the entry on block codes and minimum distance; the Hamming distance $d_{\mathrm{H}}$ and the Hamming space are as in the entry on Hamming distance; the Hamming weight $\operatorname{wt}$ is as in the entry on Hamming weight. The binomial coefficient $C(n, i)$ is as in the entry on binomial coefficients, and $\sum_{i=0}^{t}$ is a sum in the additive group $(\mathbb{Z}, +)$. The closed ball $C(x, r)$ of a metric space is as in the entry on open balls.

**Hamming ball.** For a finite field $F$, a natural number $n$, $x \in F^n$ and an integer $t \ge 0$, the subset
$$
\{y \in F^n : d_{\mathrm{H}}(x, y) \le t\}
$$
of $F^n$ is called the **Hamming ball of radius $t$ centered at $x$**. This course gives no symbol to Hamming balls.

The following hold, where $F$ is a finite field, $q = |F|$, $n$ a natural number and $x \in F^n$.

1. (Words at distance exactly $i$) For an integer $i \ge 0$, the set $\{y \in F^n : d_{\mathrm{H}}(x, y) = i\}$ is finite with $C(n, i)(q - 1)^i$ elements; in particular it is empty if $i > n$.
2. (Size of a Hamming ball) For an integer $t \ge 0$, the Hamming ball of radius $t$ centered at $x$ is finite with $\sum_{i=0}^{t} C(n, i)(q - 1)^i$ elements. This number does not depend on $x$.
3. (Radius at least $n$) If $t \ge n$, the Hamming ball of radius $t$ centered at $x$ is all of $F^n$, and hence $\sum_{i=0}^{t} C(n, i)(q - 1)^i = q^n$.
4. (Radius $0$ and $1$) The Hamming ball of radius $0$ is $\{x\}$, with $1$ element. The Hamming ball of radius $1$ has $1 + n(q - 1)$ elements.
5. (Monotonicity) $x$ lies in every Hamming ball centered at $x$. If $0 \le t \le t'$, the Hamming ball of radius $t$ centered at $x$ is a subset of that of radius $t'$, and hence $\sum_{i=0}^{t} C(n, i)(q - 1)^i \le \sum_{i=0}^{t'} C(n, i)(q - 1)^i$.
6. (Closed balls) If $t \ge 1$, the Hamming ball of radius $t$ centered at $x$ is the same set as the closed ball $C(x, t)$ of radius $t$ centered at $x$ in the Hamming space $(F^n, d_{\mathrm{H}})$.
:::

## 직관

단어 $x$에서 정확히 $i$개의 자리가 바뀐 단어를 만들려면 두 가지를 정하면 됩니다. 어느 $i$개의 자리를 바꿀지, 그리고 그 자리마다 원래 값과 다른 무엇으로 바꿀지입니다. 자리를 고르는 방법은 $C(n, i)$가지이고, 한 자리를 원래 값과 다른 값으로 바꾸는 방법은 $q - 1$가지이므로 모두 $C(n, i)(q - 1)^i$개가 나옵니다. 이진($q = 2$)이면 바꿀 값이 하나뿐이어서 자리만 고르면 되고, 개수는 $C(n, i)$입니다.

해밍 공은 바뀐 자리가 $0$개, $1$개, …, $t$개인 단어를 모두 모은 것이므로 이 수들을 더하면 됩니다. 바뀐 자리의 개수가 다르면 다른 단어이므로 겹쳐 세는 일이 없습니다. 반지름이 길이 $n$에 이르면 모든 단어가 들어오므로 합이 $q^n$이 되고, 이것은 $q^n = ((q - 1) + 1)^n$을 이항정리로 전개한 식과 같은 등식입니다.

해밍 공은 해밍 공간이라는 거리공간의 닫힌 공을 반지름이 정수인 경우만 따로 부른 것입니다. 다만 거리공간의 닫힌 공은 반지름이 양수일 때만 정의되어 있어서, 반지름이 $0$인 해밍 공 $\{x\}$는 (6)에 들어가지 않습니다. 반지름 $0$을 허락해 두면 뒤에서 오류를 하나도 정정하지 못하는 블록 부호까지 같은 식으로 다룰 수 있습니다.

## 증명

:::idea
$y$를 $y - x$로 보내는 평행이동으로 중심을 $0$으로 옮긴다. 해밍 무게가 $i$인 단어를 $0$이 아닌 좌표의 자리의 집합으로 보내면, 각 섬유는 그 자리 위에서 $0$이 아닌 값을 고르는 함수 전체와 전단사로 대응한다. 해밍 공은 거리의 값으로 나눈 섬유의 합이다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), [[prime-number]]의 (Z1)로 다룬다. 증명 안에서 $0$ 이상인 정수 $i$에 대하여
$$
\begin{aligned}
A_i &= \{y \in F^n : d_{\mathrm{H}}(x, y) = i\}, \\
W_i &= \{z \in F^n : \operatorname{wt}(z) = i\}
\end{aligned}
$$
로 둔다.

**$A_i$와 $W_i$.** $y \in F^n$이면 [[hamming-weight|해밍 무게]]의 (1)과 [[hamming-distance|해밍 거리]]의 (2)의 (ii)에 의해 $d_{\mathrm{H}}(x, y) = d_{\mathrm{H}}(y, x) = \operatorname{wt}(y - x)$이다. 따라서 $y$를 $y - x$로 보내는 함수는 $A_i$에서 $W_i$로 가고, $z$를 $z + x$로 보내는 함수는 $d_{\mathrm{H}}(x, z + x) = \operatorname{wt}(z)$이므로 $W_i$에서 $A_i$로 간다. 두 함수는 서로의 역이므로 전단사이다. 그래서 $W_i$가 원소를 $m$개 갖는 유한집합이면 $A_i$도 그렇다.

**$|F - \{0\}| = q - 1$.** $\{0\} \subseteq F$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $F - \{0\}$는 원소를 $q - 1$개 갖는다.

**(1)의 증명.** $N = \{1, \dots, n\}$이라 하고, $z \in W_i$에 $N$의 부분집합 $p(z) = \{j \in N : z_j \ne 0\}$을 대응시킨다. 해밍 무게의 정의에 의해 $|p(z)| = i$이므로 $p$는 $W_i$에서 $\mathscr{P}_i(N)$([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것)으로 가는 함수이다.

$T \in \mathscr{P}_i(N)$이라 하고 $p$의 $T$ 위의 섬유를 $E_T = \{z \in W_i : p(z) = T\}$라 하자. $z \in E_T$이면 모든 $j \in T$에서 $z_j \ne 0$이므로, $z$의 $T$로의 제한 $z|_T$([[adding-or-removing-an-element]]의 것)는 $T$에서 $F - \{0\}$으로의 함수, 곧 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 $(F - \{0\})^T$의 원소이다. 함수 $\rho : E_T \to (F - \{0\})^T$를 $\rho(z) = z|_T$로 둔다.
- $\rho$는 단사이다. $z, z' \in E_T$이고 $z|_T = z'|_T$이면 $j \in T$에서 $z_j = z'_j$이고, $j \in N - T$에서는 $p(z) = p(z') = T$이므로 $z_j = 0 = z'_j$이다. 따라서 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $z = z'$이다.
- $\rho$는 전사이다. $g \in (F - \{0\})^T$이면 $j \in T$에서 $z_j = g(j)$, $j \in N - T$에서 $z_j = 0$인 $z \in F^n$을 잡는다. 그러면 $\{j \in N : z_j \ne 0\} = T$이므로 $\operatorname{wt}(z) = |T| = i$이고 $p(z) = T$이며 $\rho(z) = g$이다.

따라서 $\rho$는 전단사이고, 함수의 개수의 (3)에 의해 $E_T$는 원소를 $(q - 1)^i$개 갖는다. 모든 섬유의 원소의 개수가 같으므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)과 원소의 개수가 정해진 부분집합의 개수의 (1)에 의해 $W_i$는 유한집합이고
$$
\begin{aligned}
|W_i| &= |\mathscr{P}_i(N)| \cdot (q - 1)^i \\
&= C(n, i)(q - 1)^i
\end{aligned}
$$
이다. 위에서 본 전단사에 의해 $A_i$도 원소를 이만큼 갖는다. $i > n$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, i) = 0$이므로 $A_i$는 공집합이다.

**(2)의 증명.** 해밍 공을 $K$라 하자. $y \in K$에 $d_{\mathrm{H}}(x, y)$를 대응시키면 [[hamming-distance|해밍 거리]]의 (1)에 의해 이 값은 $0 \le d_{\mathrm{H}}(x, y) \le t$인 정수이므로, 함수 $\delta : K \to \{0, \dots, t\}$를 얻는다. $i \in \{0, \dots, t\}$ 위의 섬유는 $\{y \in K : d_{\mathrm{H}}(x, y) = i\} = A_i$이고, (1)에 의해 유한집합이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $K$는 유한집합이고
$$
\begin{aligned}
|K| &= \sum_{i \in \{0, \dots, t\}} |A_i| \\
&= \sum_{i=0}^{t} C(n, i)(q - 1)^i
\end{aligned}
$$
이다. 둘째 등호는 원소의 개수가 정해진 부분집합의 개수의 (4)이다. 오른쪽에 $x$가 나오지 않는다.

**(3)의 증명.** $y \in F^n$이면 해밍 거리의 (1)에 의해 $d_{\mathrm{H}}(x, y) \le n \le t$이므로 $y$는 해밍 공에 속한다. 따라서 해밍 공은 $F^n$이고, [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)에 의해 원소가 $q^n$개이다. (2)와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]에 의해 등식이 나온다.

**(4)의 증명.** 해밍 거리의 (1), (2)의 (i)에 의해 $d_{\mathrm{H}}(x, y) \le 0$인 것은 정확히 $y = x$일 때이므로 반지름이 $0$인 해밍 공은 $\{x\}$이다. 반지름이 $1$이면 (2)와 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 원소의 개수는 $C(n, 0)(q - 1)^0 + C(n, 1)(q - 1)^1$이고, 이항계수의 (2)에 의해 $C(n, 0) = 1$, $C(n, 1) = n$이며 $(q - 1)^0 = 1$, $(q - 1)^1 = q - 1$이므로 이 수는 $1 + n(q - 1)$이다.

**(5)의 증명.** $d_{\mathrm{H}}(x, x) = 0 \le t$이므로 $x$는 해밍 공에 속한다. $d_{\mathrm{H}}(x, y) \le t$이고 $t \le t'$이면 $d_{\mathrm{H}}(x, y) \le t'$이므로 포함이 성립하고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 (2)에 의해 원소의 개수의 부등식이 나온다.

**(6)의 증명.** [[hamming-distance|해밍 거리]]의 (3)은 정수 $d_{\mathrm{H}}(x, y)$를 실수로 본 거리이고, $t \ge 1$이면 $t$는 양의 실수이다. [[open-ball|열린 공]]의 정의에 의해 $C(x, t) = \{y \in F^n : d_{\mathrm{H}}(x, y) \le t\}$이고, 이것은 해밍 공의 정의와 같은 조건이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 길이 3인 단어]
$F = \mathbb{Z}_3$, $n = 3$, $x = 000$이면 해밍 거리가 정확히 $1$인 단어는 $C(3, 1) \cdot 2 = 6$개로 $100, 200, 010, 020, 001, 002$이고, 정확히 $2$인 단어는 $C(3, 2) \cdot 2^2 = 12$개, 정확히 $3$인 단어는 $C(3, 3) \cdot 2^3 = 8$개입니다. 반지름이 $1$인 해밍 공은 $1 + 6 = 7$개의 원소를 갖고, 반지름이 $3$인 해밍 공은 $1 + 6 + 12 + 8 = 27 = 3^3$개, 곧 $F^3$ 전체입니다.
:::

:::example[길이 7인 이진 단어의 해밍 공]
$F = \mathbb{Z}_2$, $n = 7$이면 반지름이 $1$인 해밍 공은 원소가 $1 + 7 = 8$개이고, 반지름이 $2$인 해밍 공은 $1 + 7 + 21 = 29$개, 반지름이 $3$인 해밍 공은 $1 + 7 + 21 + 35 = 64$개입니다. 마지막 수는 $2^7 = 128$의 정확히 반입니다.
:::

:::example[반지름이 0인 해밍 공과 닫힌 공]
반지름이 $0$인 해밍 공 $\{x\}$는 (6)에 들어가지 않습니다. [[open-ball|열린 공]]의 닫힌 공 $C(x, r)$는 반지름 $r$이 양의 실수일 때만 정의되기 때문입니다. 그래도 $\{x\}$는 어떤 닫힌 공과 같은 집합입니다. 해밍 거리는 정수이므로 $0 < r < 1$인 실수 $r$에서 $C(x, r) = \{x\}$입니다. (6)이 $t \ge 1$에서만 진술되는 것은 반지름 $0$이 닫힌 공의 정의에 들어가지 않기 때문이지, 집합이 달라서가 아닙니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$, $n = 4$에서 반지름이 $1$인 해밍 공의 원소는 몇 개인가?]
(4)에 의해 $1 + 4 \cdot (5 - 1) = 17$개입니다.
:::

:::check[해밍 거리가 정확히 $i$인 단어의 개수에서 $(q - 1)^i$ 대신 $q^i$를 쓰면 무엇을 세게 되는가?]
고른 $i$개의 자리에 아무 값이나 놓는 방법을 세게 됩니다. 그러면 원래 값을 그대로 둔 자리도 들어가서, 바뀐 자리가 $i$개보다 적은 단어도 세어지고 같은 단어가 여러 번 세어질 수도 있습니다. 예컨대 $q = 2$, $n = 2$, $i = 1$이면 $C(2, 1) \cdot 2 = 4$이지만 거리가 정확히 $1$인 단어는 $2$개뿐이고, 이때 $x$ 자신은 고른 자리마다 한 번씩 두 번 세어집니다.
:::
