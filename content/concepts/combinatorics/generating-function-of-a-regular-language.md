---
title: 정규언어의 생성함수
title_en: Generating Function of a Regular Language
aliases: [정규언어의 단어의 개수, 정규언어의 생성함수는 유리함수, 오토마톤의 전이 행렬, 길이마다 단어의 개수 세기, rational generating function, counting words of a regular language, transfer matrix method]
kind: theorem
field: combinatorics
msc: ["05A15", "68Q45", "15A24"]
level: undergrad
summary: 결정적 유한 오토마톤의 상태 사이를 잇는 글자의 수를 행렬로 적으면, 길이가 m 인 단어의 개수가 그 행렬의 m 제곱의 성분으로 나온다. 케일리–해밀턴 정리에서 단어의 개수가 만족하는 점화식을 얻고, 그래서 정규언어의 길이마다의 단어의 개수의 생성함수는 두 다항식의 몫이다.
requires: [deterministic-finite-automaton, formal-language, generating-function, formal-power-series, invertible-formal-power-series, polynomial-ring, degree-of-a-polynomial, cayley-hamilton-theorem, characteristic-polynomial, coefficients-of-polynomial-function, power-of-linear-map, matrix, matrix-product, matrix-product-properties, sum-over-a-finite-set, finite-sum-of-reals, finite-sums-in-a-ring, counting-by-fibres, double-counting, string-of-symbols, mathematical-induction]
proof: full
sources:
  - ref: bousquet-melou-rational-algebraic-series
    loc: "2.1절, pp.3–4 (유리급수의 계수의 점화식); 2.2절, p.5, Theorem 2.1; 2.3절, p.7 (Regular languages and walks on digraphs)"
    checked: original
    note: "출처는 가중치가 있는 방향 그래프의 걷기의 생성함수가 행렬 1 − tX 의 역행렬의 성분이라는 것으로 유리함수임을 얻는다. 이 항목은 다항식을 성분으로 갖는 행렬의 역행렬 대신 실수 행렬의 케일리–해밀턴 정리를 쓴다. (2)와 같은 상수 계수 선형 점화식은 pp.3–4 에 유리급수의 성질로 적혀 있다. 오토마톤에서 상태 사이의 글자의 수를 행렬로 적는 것은 p.7 과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 언어에서 구문 모노이드와 단어의 개수를 셈해 맞추고 곱과 합성의 순서를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
오토마톤, $\hat{\delta}$, 정규언어는 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 것이고, 단어의 길이 $|w|$는 [[formal-language|언어와 언어의 연산]]의 것이다. 행렬의 거듭제곱 $N^m$($N^0 = I_n$)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 특성다항식 $p_N$은 [[characteristic-polynomial|특성다항식]]의 것이다. $\mathbb{R}[[X]]$와 $\mathbb{R}[X] \subseteq \mathbb{R}[[X]]$는 [[formal-power-series|형식적 멱급수환]]의 것이고, 생성함수는 [[generating-function|수열의 생성함수]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

$\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 정규언어라 하자. 결정적 유한 오토마톤의 (4)에 의해 상태가 $1, \dots, n$인 결정적 유한 오토마톤 $\mathcal{A} = (\{1, \dots, n\}, \Sigma, \delta, s, F)$를 $L = L(\mathcal{A})$이게 잡는다. $n \ge 1$이다. $(i, j)$ 성분이
$$
N_{i,j} = |\{a \in \Sigma : \delta(i, a) = j\}|
$$
인 $n \times n$ 행렬을 $N$이라 하자. $m \ge 0$에 대하여 길이가 $m$인 $L$의 단어의 개수를 $a_m$이라 하고, 수열 $a_0, a_1, \dots$의 생성함수를 $A \in \mathbb{R}[[X]]$라 하자. $p_N$의 $t^k$의 계수를 $c_k$로 쓴다($0 \le k \le n$). 특성다항식의 (1)에 의해 $c_n = (-1)^n$이다.

1. (행렬의 거듭제곱) $m \ge 0$이고 $1 \le i, j \le n$이면, $|w| = m$이고 $\hat{\delta}(i, w) = j$인 단어 $w \in \Sigma^*$는 $(N^m)_{i,j}$개이다. 따라서
   $$
   a_m = \sum_{f \in F} (N^m)_{s,f}
   $$
   이다.
2. (점화식) 모든 $m \ge 0$에서
   $$
   \begin{aligned}
   &c_0 a_m + c_1 a_{m+1} \\
   &\quad + \cdots + c_n a_{m+n} = 0
   \end{aligned}
   $$
   이다.
3. (유리함수) $Q = \sum_{k=0}^{n} c_k X^{n-k} \in \mathbb{R}[X]$라 하자. $Q$의 상수항은 $c_n = (-1)^n \ne 0$이고, $P = QA$는 $0$이거나 차수가 $n$보다 작은 다항식이다. 따라서 $\mathbb{R}[[X]]$에서
   $$
   A = P\,Q^{-1}
   $$
   이다. 곧 정규언어 $L$마다 $QA = P$이고 $Q \ne 0$인 다항식 $P, Q \in \mathbb{R}[X]$가 있다. 이때 $A$가 **유리함수**라고 말한다.
:::

:::english
Automata, $\hat{\delta}$ and regular languages are as in "deterministic finite automaton", and the length $|w|$ is as in "languages and operations on languages". The powers $N^m$ of a matrix ($N^0 = I_n$) are as in "powers of linear maps and matrices", and the characteristic polynomial $p_N$ is as in "characteristic polynomial". $\mathbb{R}[[X]]$ and $\mathbb{R}[X] \subseteq \mathbb{R}[[X]]$ are as in "ring of formal power series", and generating functions are as in "generating function of a sequence". Sums over a finite set are as in "sum over a finite set".

Let $\Sigma$ be an alphabet and $L$ a regular language over $\Sigma$. By (4) of "deterministic finite automaton", take a deterministic finite automaton $\mathcal{A} = (\{1, \dots, n\}, \Sigma, \delta, s, F)$ with states $1, \dots, n$ and $L = L(\mathcal{A})$. We have $n \ge 1$. Let $N$ be the $n \times n$ matrix whose $(i, j)$ entry is
$$
N_{i,j} = |\{a \in \Sigma : \delta(i, a) = j\}|.
$$
For $m \ge 0$ let $a_m$ be the number of words of $L$ of length $m$, and let $A \in \mathbb{R}[[X]]$ be the generating function of the sequence $a_0, a_1, \dots$. Write $c_k$ for the coefficient of $t^k$ in $p_N$ ($0 \le k \le n$). By (1) of "characteristic polynomial", $c_n = (-1)^n$.

1. (Powers of the matrix) For $m \ge 0$ and $1 \le i, j \le n$, there are $(N^m)_{i,j}$ words $w \in \Sigma^*$ with $|w| = m$ and $\hat{\delta}(i, w) = j$. Hence
   $$
   a_m = \sum_{f \in F} (N^m)_{s,f}.
   $$
2. (A recurrence) For all $m \ge 0$,
   $$
   \begin{aligned}
   &c_0 a_m + c_1 a_{m+1} \\
   &\quad + \cdots + c_n a_{m+n} = 0.
   \end{aligned}
   $$
3. (A rational function) Let $Q = \sum_{k=0}^{n} c_k X^{n-k} \in \mathbb{R}[X]$. The constant term of $Q$ is $c_n = (-1)^n \ne 0$, and $P = QA$ is a polynomial that is $0$ or has degree less than $n$. Hence, in $\mathbb{R}[[X]]$,
   $$
   A = P\,Q^{-1}.
   $$
   That is, for every regular language $L$ there are polynomials $P, Q \in \mathbb{R}[X]$ with $QA = P$ and $Q \ne 0$. We then say that $A$ is a **rational function**.
:::

## 직관

결정적 오토마톤에서는 단어 하나가 길 하나입니다. 그래서 길이가 $m$인 단어를 세는 것은 처음 상태에서 출발해 $m$걸음 뒤에 끝 상태에 닿는 길을 세는 것과 같습니다. 두 걸음으로 $i$에서 $j$로 가는 길은 중간 상태 $r$마다 $N_{i,r}N_{r,j}$개이고, 이것을 $r$에 대해 더하면 행렬의 곱 $N^2$의 성분입니다.

단어의 개수는 지금 어느 상태에 몇 개의 단어가 와 있는지, 곧 수 $n$개로 다음 걸음이 정해집니다. 이런 수열은 앞의 $n$개의 항으로 다음 항이 정해지는 점화식을 만족하고, 그 계수를 주는 것이 케일리–해밀턴 정리입니다. 점화식을 생성함수로 옮기면 다항식 $Q$를 곱했을 때 뒤쪽 계수가 모두 지워진다는 말이 됩니다. $Q$는 특성다항식의 계수를 거꾸로 늘어놓은 것입니다.

비결정적 오토마톤으로 세면 한 단어가 여러 번 세어질 수 있습니다. 세려면 먼저 결정적으로 바꾸어야 합니다.

## 증명

:::idea
단어의 끝 글자를 떼어 세면 $N^{m+1} = N^m N$이 나온다. $\sum_k c_k N^k = O$에 $N^m$을 곱하고 성분을 보면 점화식이다.
:::

:::hint
$|w| = m + 1$인 $w$를 $w = va$로 쓰고, $v$를 읽은 뒤의 상태로 나누어 세어 봅시다.
:::

:::hint
$QA$의 $l$차 계수를 $l \ge n$일 때 적고 $l = m + n$으로 두어 봅시다.
:::

:::proof
**(1)** $|w| = m$이고 $\hat{\delta}(i, w) = j$인 단어 전체의 집합을 $W_m(i, j)$로 쓰고, $|W_m(i, j)| = (N^m)_{i,j}$를 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 0$이면 단어는 $\varepsilon$뿐이고 $\hat{\delta}(i, \varepsilon) = i$이므로 $W_0(i, j)$의 원소의 개수는 $i = j$일 때 $1$, 아니면 $0$이다. 이것은 $I_n = N^0$의 성분이다.

$m$에서 맞다고 하자. 길이가 $m + 1$인 단어는 $|v| = m$인 단어 $v$와 글자 $a$로 $va$ 꼴로 정확히 한 가지로 쓰인다. $va \in W_{m+1}(i, j)$에 상태 $r = \hat{\delta}(i, v)$를 대응시키면, $r$ 위의 섬유는 $v \in W_m(i, r)$이고 $\delta(r, a) = j$인 $va$ 전체이므로 [[double-counting|두 가지로 세기]]의 (4)와 귀납 가정에 의해 원소가 $(N^m)_{i,r} N_{r,j}$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[matrix-product|행렬의 곱]]의 (2)에 의해
$$
\begin{aligned}
&|W_{m+1}(i, j)| \\
&\quad = \sum_{r=1}^{n} (N^m)_{i,r} N_{r,j} \\
&\quad = (N^m N)_{i,j} = (N^{m+1})_{i,j}
\end{aligned}
$$
이다. 길이가 $m$인 $L$의 단어에 $\hat{\delta}(s, w) \in F$를 대응시키고 다시 섬유로 나누어 세면 $a_m = \sum_{f \in F} |W_m(s, f)|$이다.

**(2)** [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)에 의해 $\sum_{k=0}^{n} c_k N^k = O$이다. 왼쪽에 $N^m$을 곱하면 [[matrix-product-properties|행렬의 곱의 성질]]의 (2), (3)과 거듭제곱의 (5)(ii)에 의해 $\sum_{k=0}^{n} c_k N^{m+k} = O$이다. $(s, f)$ 성분을 $f \in F$에 대하여 더하고 [[matrix|행렬]]의 (1)과 유한집합 위의 합의 (4)(i)을 쓰면
$$
\begin{aligned}
0 &= \sum_{f \in F} \sum_{k=0}^{n} c_k (N^{m+k})_{s,f} \\
&= \sum_{k=0}^{n} c_k \sum_{f \in F} (N^{m+k})_{s,f} \\
&= \sum_{k=0}^{n} c_k a_{m+k}
\end{aligned}
$$
이다.

**(3)** $0 \le j \le n$에서 $Q$의 $j$차 계수는 $c_{n-j}$이고 $j > n$이면 $0$이다. 특히 상수항은 $c_n = (-1)^n$이다. $l \ge n$이라 하고 $m = l - n$으로 두면 $QA$의 $l$차 계수는
$$
\begin{aligned}
\sum_{j=0}^{n} c_{n-j}\, a_{l-j} &= \sum_{k=0}^{n} c_k\, a_{l-n+k} \\
&= \sum_{k=0}^{n} c_k\, a_{m+k} = 0
\end{aligned}
$$
이다. 첫 등식은 $k = n - j$로 순서를 바꾼 것이고 마지막은 (2)이다. 형식적 멱급수환의 (3)(i)에 의해 $P = QA$는 다항식이고, [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $0$이거나 차수가 $n$보다 작다. $Q$의 상수항이 $0$이 아니므로 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 $Q$는 가역이고 $A = PQ^{-1}$이다.
:::

## 예시와 반례

:::example[a 가 짝수 번 나오는 단어]
$\Sigma = \{a, b\}$이고 상태 $1$은 짝수 번, $2$는 홀수 번이라 합시다. $s = 1$, $F = \{1\}$입니다. 상태마다 $b$는 제자리로, $a$는 다른 상태로 가므로
$$
N = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \qquad p_N = t^2 - 2t
$$
입니다. 점화식은 $a_{m+2} = 2a_{m+1}$이고, $a_0 = 1$(빈 단어), $a_1 = 1$($b$)입니다. 그래서 $a_m$은 차례로 $1, 1, 2, 4, 8, \dots$입니다. $Q = 1 - 2X$이고
$$
P = (1 - 2X)A = 1 - X
$$
이므로 $A = (1 - X)(1 - 2X)^{-1}$입니다. $m \ge 1$이면 길이가 $m$인 단어 $2^m$개 가운데 꼭 절반이 이 언어에 듭니다.
:::

:::example[모든 단어]
$L = \Sigma^*$이고 글자가 $q$개이면 상태 하나로 충분하고 $N = (q)$, $p_N = q - t$입니다. $Q = -1 + qX$, $P = QA = -1$이므로 $A = (1 - qX)^{-1}$이고, 이것은 $\sum_{m \ge 0} q^m X^m$입니다. 이 $n = 1$의 예에서 $c_1 = -1$이라는 부호가 보입니다.
:::

:::counterexample[비결정적 오토마톤으로 세면 넘친다]
$\Sigma = \{a\}$이고 상태 $1$에서 $a$로 $1$과 $2$에 모두 갈 수 있고 $2$에서는 갈 곳이 없으며, 처음 상태가 $1$, 끝 상태가 $1$과 $2$인 비결정적 오토마톤을 생각합시다. 단어 $a$를 읽는 달림은 두 가지 모두 끝 상태에서 끝납니다. 행렬로 세면 길이 $1$에서 $2$가 나오지만 단어는 하나뿐입니다. (1)에서 결정적이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[유한 언어의 생성함수는 어떤 모양일까요?]
다항식입니다. 어떤 길이부터는 단어가 없으므로 계수가 $0$입니다. 유한 언어는 정규언어이므로 (3)에도 맞고, 이때 $Q = 1$로 잡을 수도 있습니다.
:::

:::check[서로 만나지 않는 두 정규언어의 합집합의 생성함수는 무엇일까요?]
두 생성함수의 합입니다. 길이마다 개수가 더해지기 때문입니다. 만나는 경우에는 교집합의 생성함수를 한 번 빼야 합니다.
:::
