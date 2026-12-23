---
title: 정수 위의 단순 걷기
title_en: Simple Walk on the Integers
aliases: [단순 걷기, 대칭 단순 걷기, 1차원 무작위 걷기, 시각 2m 에 0 으로 돌아올 확률, simple random walk, symmetric random walk on the line]
kind: definition
field: probability
msc: ["60G50", "60C05", "05A15"]
level: undergrad
summary: 1 과 −1 로 된 길이 n 인 열 전체에 균등 확률을 주고 그 부분합을 시각마다의 위치로 읽는다. 시각 n 에 k 에 있는 경로의 개수를 이항계수로 세고, 경로를 한 시각에서 자르는 것과 부호나 차례를 뒤집는 것이 확률을 어떻게 옮기는지, 시각 2m 에 0 에 있을 확률의 어림을 증명한다.
requires: [finite-set, number-of-elements-is-unique, number-of-functions, uniform-distribution, binomial-coefficient, finite-sum-of-reals, even-and-odd, sums-of-random-signs, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, mathematical-induction, number-of-subsets-of-given-size, central-binomial-coefficient-bounds, central-binomial-coefficient-and-wallis, product-probability-space]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1 Random Walks in Euclidean Space, Definition 12.1 p.471 (23732–23737줄), 소절 Random Walks on the Real Line p.472 (23776–23793줄), 소절 Returns and First Returns, Theorem 12.1 p.472–473 (23795–23827줄), Exercises 의 4 p.482 (24344–24348줄), Exercises 의 13 p.486; 12.3 Arc Sine Laws, Exercises 의 2 p.496–497 (25167–25185줄)"
    checked: original
    note: "출처는 독립이고 분포가 같은 확률변수의 무한한 열 X_k 의 부분합의 열을 random walk 라 정의하고, 값이 ±1 이고 확률이 1/2 씩인 경우에는 길이 n 인 경로의 확률이 모두 2^{−n} 이라고 적는다. 이 항목은 n 마다 길이 n 인 열의 집합 위의 균등 확률공간을 따로 두어 정의하며, (7)이 두 말을 잇는다. (6)의 (i)이 Theorem 12.1 이고 출처는 0 에서 0 으로 가는 경로의 개수가 이항계수임을 그대로 적는다. 연습문제 4 는 스털링 공식으로 u_{2m} 의 어림을 보이게 하고, (6)의 (iii)은 월리스 적분으로 얻은 부등식이다. 연습문제 13 은 같은 어림을 이항계수로 적은 것이다. 12.3절의 연습문제 2 가 (5)의 차례를 뒤집은 걷기이다. 그 (a)의 등식은 'S*_k = S_m − S_{n−k}' 로 인쇄되어 있는데, 길이가 m 인 걷기이므로 (5)의 (ii)와 같이 S_m − S_{m−k} 여야 맞다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.3.2 Simple random walk in one dimension (p.94–95)"
    checked: original
    note: "출처는 0 으로 돌아오려면 오른쪽 걸음과 왼쪽 걸음의 수가 같아야 해서 짝수 시각만 가능하다는 것과 u_{2n} 의 식을 적고, 스털링 공식으로 1/√(πn) 과 견준다. (6)의 (i)과 (iii)에 해당한다. 출처는 이 어림을 u_{2n} 의 급수가 발산한다는 데 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 집합의 원소의 길이 $n$인 열과 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 실수의 유한 합과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. 정수는 실수로도 본다.

**걸음의 열과 위치.** $0$ 이상인 정수 $n$에 대하여 $1$과 $-1$로 된 길이 $n$인 열 전체의 집합을
$$
\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}
$$
으로 쓴다. 이 집합은 원소를 $2^n$개 갖고, $n = 0$이면 빈 열 하나만 갖는다. $\omega \in \mathsf{W}_n$의 $t$번째 항 $\omega(t)$를 $\omega$의 **$t$번째 걸음**이라 하고, $0 \le t \le n$인 정수 $t$에서
$$
s_t(\omega) = \sum_{i=1}^{t} \omega(i)
$$
를 $\omega$의 **시각 $t$의 위치**라 한다. $s_0(\omega) = 0$이다. $s_0(\omega), \dots, s_n(\omega)$를 $\omega$의 **$n$걸음 경로**라 한다. $\mathsf{W}_n$ 위의 균등 확률공간의 확률을 $P_n$으로 쓴다. 이 확률공간과 그 위의 위치 $s_0, \dots, s_n$을 $n$걸음의 **정수 위의 단순 걷기**(simple walk on the integers)라 한다. $n$마다 확률공간이 다르고, 걸음이 무한히 많은 열에는 확률을 주지 않는다.

**경로의 개수와 돌아올 확률.** 정수 $k$에 대하여 $s_n(\omega) = k$인 $\omega \in \mathsf{W}_n$의 개수를 $N(n, k)$로 쓴다. $0$ 이상인 정수 $m$에 대하여
$$
u_{2m} = P_{2m}(s_{2m} = 0)
$$
으로 쓴다.

**자르기와 뒤집기.** $\omega \in \mathsf{W}_n$이고 $0 \le t \le n$일 때, $\omega$의 처음 $t$개의 항으로 된 열을 $\omega_{\le t} \in \mathsf{W}_t$로, $i$번째 항이 $\omega(t + i)$인 길이 $n - t$인 열을 $\omega_{> t} \in \mathsf{W}_{n-t}$로 쓴다. $i$번째 항이 $-\omega(i)$인 열을 $-\omega$로, $\omega(n + 1 - i)$인 열을 $\overleftarrow{\omega}$로 쓴다. 둘 다 $\mathsf{W}_n$의 원소이다.

다음이 성립한다. 아래에서 $m$, $n$은 $0$ 이상인 정수이고 $k$는 정수이며 $\omega \in \mathsf{W}_n$이다.

1. (한 걸음씩 옮긴다)
   - (i) $1 \le t \le n$이면 $s_t(\omega) - s_{t-1}(\omega) = \omega(t)$이고 이 값은 $1$이거나 $-1$이다. $0 \le t \le n$이면 $s_t(\omega)$는 $|s_t(\omega)| \le t$인 정수이고, $t$가 짝수이면 짝수, 홀수이면 홀수이다.
   - (ii) $0 \le i \le j \le n$이고 정수 $c$가 $s_i(\omega)$와 $s_j(\omega)$ 사이에 있으면(두 값과 같아도 된다) $i \le t \le j$이고 $s_t(\omega) = c$인 정수 $t$가 있다.
2. (경로의 개수) $n + k$가 짝수이면
   $$
   N(n, k) = C\Bigl(n, \frac{n + k}{2}\Bigr)
   $$
   이고, $n + k$가 홀수이면 $N(n, k) = 0$이다. $P_n(s_n = k) = N(n, k)/2^n$이다.
3. (개수의 등식)
   - (i) $N(n, -k) = N(n, k)$이다.
   - (ii) $N(n + 1, k) = N(n, k - 1) + N(n, k + 1)$이다.
   - (iii) $n \ge 1$이면
     $$
     \begin{aligned}
     &N(n - 1, k - 1) \\
     &\quad - N(n - 1, k + 1) \\
     &= \frac{k}{n}\,N(n, k)
     \end{aligned}
     $$
     이다.
4. (한 시각에서 자르기) $t$가 $0 \le t \le n$인 정수라 하자.
   - (i) $\omega$를 $(\omega_{\le t}, \omega_{> t})$로 보내는 함수 $\mathsf{W}_n \to \mathsf{W}_t \times \mathsf{W}_{n-t}$는 전단사이다. $0 \le i \le t$이면 $s_i(\omega) = s_i(\omega_{\le t})$이고, $0 \le i \le n - t$이면 $s_{t+i}(\omega) = s_t(\omega) + s_i(\omega_{> t})$이다.
   - (ii) $A \subseteq \mathsf{W}_t$, $B \subseteq \mathsf{W}_{n-t}$이면
     $$
     \begin{aligned}
     &P_n(\{\omega : \omega_{\le t} \in A, \\
     &\qquad \omega_{> t} \in B\}) \\
     &\quad = P_t(A)\,P_{n-t}(B)
     \end{aligned}
     $$
     이다. 특히 $P_n(\{\omega : \omega_{\le t} \in A\}) = P_t(A)$이다. 곧 처음 $t$걸음으로 정해지는 사건의 확률은 $n$에 따라 달라지지 않는다.
5. (부호와 차례 뒤집기)
   - (i) $\omega$를 $-\omega$로 보내는 함수는 $\mathsf{W}_n$에서 $\mathsf{W}_n$으로의 전단사이고, $0 \le t \le n$이면 $s_t(-\omega) = -s_t(\omega)$이다.
   - (ii) $\omega$를 $\overleftarrow{\omega}$로 보내는 함수는 $\mathsf{W}_n$에서 $\mathsf{W}_n$으로의 전단사이고, $0 \le t \le n$이면 $s_t(\overleftarrow{\omega}) = s_n(\omega) - s_{n-t}(\omega)$이다.
   - (iii) $E \subseteq \mathsf{W}_n$이면 $\{\omega : -\omega \in E\}$와 $\{\omega : \overleftarrow{\omega} \in E\}$의 확률은 $P_n(E)$이다.
6. (시각 $2m$에 $0$에 있을 확률)
   - (i) $u_{2m} = C(2m, m)/4^m$이고 $u_0 = 1$이다. $n$이 홀수이면 $P_n(s_n = 0) = 0$이다.
   - (ii) $m \ge 1$이면 $u_{2m} = \dfrac{2m - 1}{2m}\,u_{2m-2}$이다.
   - (iii) $m \ge 0$이면 $\dfrac{1}{\sqrt{\pi(m + 1/2)}} \le u_{2m}$이고, $m \ge 1$이면 $u_{2m} < \dfrac{1}{\sqrt{\pi m}}$이다. 따라서 $\lim_{m \to \infty} u_{2m} = 0$이다.
   - (iv) 모든 정수 $k$에서 $P_{2m}(s_{2m} = k) \le u_{2m}$이고 $P_{2m+1}(s_{2m+1} = k) \le u_{2m}$이다.
7. (공정한 부호의 합) $n \ge 1$이면, $1 \le i \le n$인 정수 $i$마다 $\omega$를 $\omega(i)$로 보내는 확률변수 $n$개는 [[sums-of-random-signs|공정한 부호의 합]]의 서로 독립인 공정한 부호이고, $s_n$은 그 합 $T_n$이다.
:::

:::english
Finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on them. Sequences of length $n$ of elements of a set and the set $B^A$ of functions are as in the entry on the number of functions; uniform probability spaces are as in the entry on uniform distributions. The binomial coefficient $C(n, k)$, finite sums of reals with the empty sum, and even and odd numbers are as in their entries. Integers are also regarded as real numbers.

**Sequences of steps and positions.** For an integer $n \ge 0$, the set of all sequences of length $n$ of $1$s and $-1$s is written
$$
\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}.
$$
It has $2^n$ elements, and for $n = 0$ it has the empty sequence as its only element. The $t$th term $\omega(t)$ of $\omega \in \mathsf{W}_n$ is called the **$t$th step** of $\omega$, and for an integer $t$ with $0 \le t \le n$,
$$
s_t(\omega) = \sum_{i=1}^{t} \omega(i)
$$
is called the **position of $\omega$ at time $t$**. We have $s_0(\omega) = 0$. We call $s_0(\omega), \dots, s_n(\omega)$ the **$n$-step path** of $\omega$. The probability of the uniform probability space on $\mathsf{W}_n$ is written $P_n$. This probability space together with the positions $s_0, \dots, s_n$ on it is called the **simple walk on the integers** with $n$ steps. The probability space differs for different $n$, and no probability is given to sequences of infinitely many steps.

**Numbers of paths and return probabilities.** For an integer $k$, the number of $\omega \in \mathsf{W}_n$ with $s_n(\omega) = k$ is written $N(n, k)$. For an integer $m \ge 0$ we write
$$
u_{2m} = P_{2m}(s_{2m} = 0).
$$

**Cutting and reversing.** For $\omega \in \mathsf{W}_n$ and $0 \le t \le n$, the sequence of the first $t$ terms of $\omega$ is written $\omega_{\le t} \in \mathsf{W}_t$, and the sequence of length $n - t$ whose $i$th term is $\omega(t + i)$ is written $\omega_{> t} \in \mathsf{W}_{n-t}$. The sequence whose $i$th term is $-\omega(i)$ is written $-\omega$, and the one whose $i$th term is $\omega(n + 1 - i)$ is written $\overleftarrow{\omega}$. Both are elements of $\mathsf{W}_n$.

The following hold. Below, $m$ and $n$ are nonnegative integers, $k$ is an integer, and $\omega \in \mathsf{W}_n$.

1. (One step at a time)
   - (i) If $1 \le t \le n$, then $s_t(\omega) - s_{t-1}(\omega) = \omega(t)$, which is $1$ or $-1$. If $0 \le t \le n$, then $s_t(\omega)$ is an integer with $|s_t(\omega)| \le t$, even if $t$ is even and odd if $t$ is odd.
   - (ii) If $0 \le i \le j \le n$ and an integer $c$ lies between $s_i(\omega)$ and $s_j(\omega)$ (equality allowed), then there is an integer $t$ with $i \le t \le j$ and $s_t(\omega) = c$.
2. (Numbers of paths) If $n + k$ is even, then
   $$
   N(n, k) = C\Bigl(n, \frac{n + k}{2}\Bigr),
   $$
   and if $n + k$ is odd, then $N(n, k) = 0$. We have $P_n(s_n = k) = N(n, k)/2^n$.
3. (Identities)
   - (i) $N(n, -k) = N(n, k)$.
   - (ii) $N(n + 1, k) = N(n, k - 1) + N(n, k + 1)$.
   - (iii) If $n \ge 1$, then
     $$
     \begin{aligned}
     &N(n - 1, k - 1) \\
     &\quad - N(n - 1, k + 1) \\
     &= \frac{k}{n}\,N(n, k).
     \end{aligned}
     $$
4. (Cutting at a time) Let $t$ be an integer with $0 \le t \le n$.
   - (i) The function $\mathsf{W}_n \to \mathsf{W}_t \times \mathsf{W}_{n-t}$ sending $\omega$ to $(\omega_{\le t}, \omega_{> t})$ is a bijection. If $0 \le i \le t$, then $s_i(\omega) = s_i(\omega_{\le t})$; if $0 \le i \le n - t$, then $s_{t+i}(\omega) = s_t(\omega) + s_i(\omega_{> t})$.
   - (ii) If $A \subseteq \mathsf{W}_t$ and $B \subseteq \mathsf{W}_{n-t}$, then
     $$
     \begin{aligned}
     &P_n(\{\omega : \omega_{\le t} \in A, \\
     &\qquad \omega_{> t} \in B\}) \\
     &\quad = P_t(A)\,P_{n-t}(B).
     \end{aligned}
     $$
     In particular $P_n(\{\omega : \omega_{\le t} \in A\}) = P_t(A)$; that is, the probability of an event determined by the first $t$ steps does not depend on $n$.
5. (Reversing signs and order)
   - (i) The function sending $\omega$ to $-\omega$ is a bijection from $\mathsf{W}_n$ to $\mathsf{W}_n$, and $s_t(-\omega) = -s_t(\omega)$ for $0 \le t \le n$.
   - (ii) The function sending $\omega$ to $\overleftarrow{\omega}$ is a bijection from $\mathsf{W}_n$ to $\mathsf{W}_n$, and $s_t(\overleftarrow{\omega}) = s_n(\omega) - s_{n-t}(\omega)$ for $0 \le t \le n$.
   - (iii) If $E \subseteq \mathsf{W}_n$, then $\{\omega : -\omega \in E\}$ and $\{\omega : \overleftarrow{\omega} \in E\}$ have probability $P_n(E)$.
6. (The probability of being at $0$ at time $2m$)
   - (i) $u_{2m} = C(2m, m)/4^m$ and $u_0 = 1$. If $n$ is odd, then $P_n(s_n = 0) = 0$.
   - (ii) If $m \ge 1$, then $u_{2m} = \dfrac{2m - 1}{2m}\,u_{2m-2}$.
   - (iii) If $m \ge 0$, then $\dfrac{1}{\sqrt{\pi(m + 1/2)}} \le u_{2m}$, and if $m \ge 1$, then $u_{2m} < \dfrac{1}{\sqrt{\pi m}}$. Hence $\lim_{m \to \infty} u_{2m} = 0$.
   - (iv) For every integer $k$, $P_{2m}(s_{2m} = k) \le u_{2m}$ and $P_{2m+1}(s_{2m+1} = k) \le u_{2m}$.
7. (Sum of fair signs) If $n \ge 1$, the $n$ random variables sending $\omega$ to $\omega(i)$, one for each integer $i$ with $1 \le i \le n$, are mutually independent fair random signs in the sense of the entry on sums of fair random signs, and $s_n$ is their sum $T_n$.
:::

## 직관

동전을 던져 앞면이면 오른쪽으로 한 칸, 뒷면이면 왼쪽으로 한 칸 갑니다. $0$에서 떠나 $n$번 던지면 길이 $n$인 $1$과 $-1$의 열이 하나 나오고, $t$번째까지 더한 것이 그때 서 있는 자리입니다. 어느 열이나 확률이 $2^{-n}$으로 같으므로, 확률을 묻는 일이 경로를 세는 일로 바뀝니다. 경로를 세는 데에는 경로를 다른 경로로 하나씩 옮겨 개수를 견주는 방법을 자주 씁니다.

(2)를 읽는 법은 이렇습니다. 시각 $n$에 $k$에 있으려면 오른쪽 걸음이 왼쪽 걸음보다 $k$번 많아야 하므로 오른쪽 걸음이 $(n + k)/2$번입니다. 어느 차례에 오른쪽으로 갔는지를 고르는 방법이 이항계수입니다.

(1)의 (ii)는 연속함수의 사잇값 정리와 닮았습니다. 한 번에 한 칸만 옮기므로 정수를 건너뛸 수 없습니다. 한 번에 두 칸씩 옮길 수 있는 걷기라면 이 말은 성립하지 않습니다.

(4)는 경로를 두 토막으로 자르면 앞 토막과 뒤 토막을 따로 셀 수 있다는 것이고, 뒤 토막은 다시 $0$에서 떠나는 걷기로 봅니다. (5)의 (ii)는 경로의 그림을 끝점을 원점으로 삼아 거꾸로 읽은 것입니다.

(6)에 따르면 $2m$걸음 뒤에 출발점에 서 있을 확률은 $1/\sqrt{\pi m}$에 가깝습니다. 걸음이 네 배가 되면 확률은 반쯤이 됩니다.

## 성질의 증명

:::proof
정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로, 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|\mathsf{W}_n| = 2^n$이고, [[uniform-distribution|균등 분포]]의 (2)에 의해 $E \subseteq \mathsf{W}_n$이면 $P_n(E) = |E|/2^n$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 $s_t(\omega)$는 $\{1, \dots, t\}$ 위의 합 $\sum_{i \in \{1, \dots, t\}} \omega(i)$이다. 유한집합 위의 합의 번호를 "유한 합의 (5)"처럼 쓴다.

**1의 증명.** (i) 끝항을 떼면([[finite-sum-of-reals|실수의 유한 합]]의 (3)) $s_t(\omega) = s_{t-1}(\omega) + \omega(t)$이다. $t$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $s_0(\omega) = 0$은 $|s_0(\omega)| \le 0$인 짝수이다. $s_{t-1}(\omega)$가 $|s_{t-1}(\omega)| \le t - 1$인 정수이고 $t - 1$과 짝홀이 같으면, $1$이나 $-1$을 더한 $s_t(\omega)$는 $|s_t(\omega)| \le t$인 정수이고 짝홀이 바뀌므로 $t$와 짝홀이 같다.

(ii) 먼저 $s_i(\omega) \le c \le s_j(\omega)$라 하자. $i \le t \le j$이고 $s_t(\omega) \le c$인 정수 $t$ 전체의 집합은 $i$를 원소로 가지고 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소 $t$를 갖는다. $t = j$이면 $c \le s_j(\omega) \le c$이므로 $s_j(\omega) = c$이다. $t < j$이면 $c < s_{t+1}(\omega)$이므로 $c + 1 \le s_{t+1}(\omega) \le s_t(\omega) + 1$이고, 따라서 $c \le s_t(\omega) \le c$이다. $s_j(\omega) \le c \le s_i(\omega)$이면 $-\omega$와 $-c$에 앞의 경우를 쓴다. $s_t(-\omega) = -s_t(\omega)$라는 것은 유한 합의 (4)의 (i)이다.

**2의 증명.** $\omega \in \mathsf{W}_n$에 $i$번째 항이 $(1 + \omega(i))/2$인 열을 대응시키면 $\mathsf{W}_n$에서 $\{0, 1\}^{\{1, \dots, n\}}$으로의 전단사가 된다($g$를 $i$번째 항이 $2g(i) - 1$인 열로 보내는 것이 역함수이다). $\omega(i) = 1$인 $i$의 개수를 $j$라 하면 $\omega(i) = -1$인 $i$의 개수는 $n - j$이므로, 유한 합의 (5)의 (ii)와 (4)의 (iv)에 의해 $s_n(\omega) = j - (n - j) = 2j - n$이다. 따라서 $s_n(\omega) = k$인 것은 정확히 $2j = n + k$일 때이다. $n + k$가 홀수이면 그런 $\omega$가 없다. $n + k$가 짝수이면 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 그런 열은 $C(n, (n + k)/2)$개이다. 확률의 식은 $P_n(E) = |E|/2^n$이다.

**3의 증명.** (i) $n - k$와 $n + k$는 차가 짝수이므로 짝홀이 같다. 둘 다 홀수이면 두 쪽이 $0$이다. 둘 다 짝수이면 $n - \tfrac{n + k}{2} = \tfrac{n - k}{2}$이므로 [[binomial-coefficient|이항계수]]의 (3)에 의해 두 쪽이 같다.

(ii) $n + 1 + k$가 홀수이면 세 수가 모두 $0$이다. 짝수이면 $j = (n + 1 + k)/2$로 둘 때 왼쪽은 $C(n + 1, j)$이고, 오른쪽은 $(n + k - 1)/2 = j - 1$, $(n + k + 1)/2 = j$이므로 $C(n, j - 1) + C(n, j)$이다. 두 쪽은 이항계수 항목의 파스칼 규칙에 의해 같다.

(iii) $n + k$가 홀수이면 $(n - 1) + (k - 1)$과 $(n - 1) + (k + 1)$도 홀수이므로 세 수가 모두 $0$이다. 짝수이면 $j = (n + k)/2$로 둘 때 왼쪽은 $C(n - 1, j - 1) - C(n - 1, j)$이다. 이항계수의 흡수 등식 (4)에 의해 $n\,C(n - 1, j - 1) = j\,C(n, j)$이고, 여기에 $j$ 대신 $n - j$를 넣고 대칭 (3)을 두 번 쓰면
$$
\begin{aligned}
&n\,C(n - 1, j) \\
&\quad = n\,C(n - 1, n - j - 1) \\
&\quad = (n - j)\,C(n, n - j) \\
&\quad = (n - j)\,C(n, j)
\end{aligned}
$$
이다. 두 식의 차는 $(2j - n)\,C(n, j) = k\,N(n, k)$이므로, 양변을 $n$으로 나누면 된다.

**4의 증명.** (i) $(\alpha, \beta) \in \mathsf{W}_t \times \mathsf{W}_{n-t}$에 대하여 $i \le t$이면 $\alpha(i)$, $i > t$이면 $\beta(i - t)$를 $i$번째 항으로 하는 열을 대응시키는 함수가 역함수이다. $i \le t$이면 $s_i(\omega)$와 $s_i(\omega_{\le t})$는 같은 항의 합이다. $0 \le i \le n - t$이면 $\{1, \dots, t + i\}$를 $\{1, \dots, t\}$와 $\{t + 1, \dots, t + i\}$로 나누고(유한 합의 (5)의 (i)) 뒤의 합의 번호를 $t$만큼 옮기면(유한 합의 (3)) $s_{t+i}(\omega) = s_t(\omega) + s_i(\omega_{> t})$이다.

(ii) (i)의 전단사는 왼쪽의 사건을 $A \times B$로 옮기므로 유한 합의 (7)에 의해 그 원소는 $|A|\,|B|$개이다. $2^n = 2^t\,2^{n-t}$이므로 확률은 $(|A|/2^t)(|B|/2^{n-t})$이다. $B = \mathsf{W}_{n-t}$로 두면 $P_{n-t}(B) = 1$이다.

**5의 증명.** 두 함수는 두 번 되풀이하면 항등함수이므로 전단사이다. (i)의 등식은 유한 합의 (4)의 (i)이다. (ii) $s_t(\overleftarrow{\omega})$는 $\omega(n), \omega(n - 1), \dots, \omega(n - t + 1)$의 합, 곧 (유한 합의 (3)에 의해) $\{n - t + 1, \dots, n\}$ 위의 $\omega(i)$의 합이다. (4)의 (i)을 $t$ 대신 $n - t$에 쓰면 이 합은 $s_n(\omega) - s_{n-t}(\omega)$이다. (iii) 두 사건은 각각 $E$와 전단사로 대응하므로 원소의 개수가 $|E|$이다.

**6의 증명.** (i) (2)에 $n = 2m$, $k = 0$을 넣고 $2^{2m} = 4^m$을 쓴다. $C(0, 0) = 1$이므로 $u_0 = 1$이다. $n$이 홀수이면 (2)에 의해 $N(n, 0) = 0$이다.

(ii) [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (2)의 (ii)에 $n = m - 1$을 넣으면 $m\,C(2m, m) = 2(2m - 1)\,C(2m - 2, m - 1)$이다. 양변을 $m\,4^m$으로 나눈다.

(iii) 두 부등식은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)을 $4^m$으로 나눈 것이다. $\varepsilon > 0$이면 $m > 1/(\pi\varepsilon^2)$인 모든 자연수 $m$에서 $0 < u_{2m} < 1/\sqrt{\pi m} < \varepsilon$이므로 극한은 $0$이다.

(iv) 중심 이항계수의 어림의 (2)의 (i)에 의해 모든 정수 $j$에서 $C(2m, j) \le C(2m, m)$이므로 (2)에 의해 $N(2m, k) \le C(2m, m)$이고, $4^m$으로 나누면 첫째 부등식이다. (3)의 (ii)에 의해 $N(2m + 1, k) = N(2m, k - 1) + N(2m, k + 1) \le 2\,C(2m, m)$이고, $2^{2m+1} = 2 \cdot 4^m$으로 나누면 둘째 부등식이다.

**7의 증명.** $\{1, -1\}$ 위의 균등 확률공간 $n$개의 [[product-probability-space|곱 확률공간]]은 표본공간이 $\mathsf{W}_n$이고 모든 원소의 확률이 $\tfrac12$을 $n$번 곱한 $2^{-n}$이므로 $\mathsf{W}_n$ 위의 균등 확률공간이다. 이제 [[sums-of-random-signs|공정한 부호의 합]]의 (5)에 의해 $\omega$를 $\omega(i)$로 보내는 함수들은 서로 독립인 공정한 부호이고, 그 합이 $s_n$이다.
:::

## 예시와 반례

:::example[세 걸음의 여덟 경로]
$n = 3$이면 $\mathsf{W}_3$의 원소는 $8$개이고 마지막 위치는 $3$이 한 번, $1$이 세 번, $-1$이 세 번, $-3$이 한 번입니다. (2)의 식은 $C(3, 3) = 1$, $C(3, 2) = 3$, $C(3, 1) = 3$, $C(3, 0) = 1$로 이와 같습니다. (3)의 (iii)을 $n = 3$, $k = 1$에 써 보면 $N(2, 0) - N(2, 2) = 2 - 1 = 1$이고 $\tfrac13 \cdot 3 = 1$입니다.
:::

:::example[돌아올 확률의 처음 몇 값]
$u_0, u_2, u_4, u_6, u_8$은 $1, \tfrac12, \tfrac38, \tfrac{5}{16}, \tfrac{35}{128}$입니다. (6)의 (ii)에 따라 $\tfrac12, \tfrac34, \tfrac56, \tfrac78$을 차례로 곱한 것입니다. $m = 50$, 곧 $100$걸음이면 $u_{100}$은 약 $0.0796$이고, (iii)의 두 끝은 약 $0.0794$와 $0.0798$입니다.
:::

:::counterexample[두 시각의 위치가 독립이 아닌 두 걸음]
걸음 $\omega(1)$과 $\omega(2)$는 독립이지만 위치 $s_1$과 $s_2$는 그렇지 않습니다. $P_2(s_1 = 1) = \tfrac12$이고 $P_2(s_2 = 2) = \tfrac14$인데, $s_2 = 2$이면 반드시 $s_1 = 1$이므로 두 사건이 함께 일어날 확률은 $\tfrac14$이고 곱 $\tfrac18$과 다릅니다. (4)의 (ii)에서 서로 곱해지는 것은 앞 토막의 사건과 뒤 토막의 사건이고, 뒤 토막의 사건은 자른 자리에서 다시 잰 위치 $s_i(\omega_{>t})$로 적은 것입니다.
:::

## 확인 질문

:::check[n = 0 이면 무엇이 남는가?]
$\mathsf{W}_0$의 원소는 빈 열 하나이고 위치는 $s_0 = 0$뿐입니다. $N(0, 0) = 1$이고 $k \ne 0$이면 $N(0, k) = 0$입니다. (2)의 식도 $C(0, k/2)$가 $k = 0$일 때만 $1$이므로 같은 값을 줍니다. $u_0 = P_0(s_0 = 0) = 1$입니다.
:::

:::check[시각 10 에 4 에 있는 경로는 몇 개인가? 시각 10 에 5 에 있는 경로는?]
$10 + 4 = 14$이므로 (2)에 의해 $C(10, 7) = 120$개입니다. 오른쪽으로 일곱 번, 왼쪽으로 세 번 간 경로들입니다. $10 + 5$는 홀수이므로 $5$에 있는 경로는 없습니다. 짝수 시각에는 짝수에만 있을 수 있습니다.
:::
