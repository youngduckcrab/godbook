---
title: 드무아브르–라플라스 정리의 한쪽 꼴
title_en: One-Sided de Moivre–Laplace Theorem
aliases: [한쪽 꼴의 드무아브르–라플라스 정리, 이항확률의 누적합의 극한, "Σ_{x_k ≤ b} b_{n,p}(k) → Φ(b)", one-sided de Moivre–Laplace theorem, de Moivre–Laplace theorem for the binomial distribution function]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "0 < p < 1 이면 (k − np)/√(npq) 가 b 이하인 k 에 대한 이항확률 b_{n,p}(k) 의 합은 Φ(b) 로, b 보다 큰 k 에 대한 합은 1 − Φ(b) 로 수렴하고, 부등식을 엄격하게 바꿔도 같다. 체비쇼프 부등식에서 나오는 꼬리의 어림 1/A² 와, 한 점에 실린 이항확률이 0 으로 간다는 것을 함께 진술한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, floor-function, square-root-exists, sequence, limit-of-sequence, limit-of-sum-and-product, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, variance, chebyshev-inequality, binomial-distribution, expectations-of-standard-distributions, variances-of-standard-distributions, limit-of-compound-interest, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds, local-de-moivre-laplace-theorem, de-moivre-laplace-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 p.330 (prob.txt 16687–16693줄); 같은 절 Example 9.3 p.332–333 (16806–16824줄); 9.1절 연습문제 1 p.338 (17052–17058줄), 9, 10, 13 p.339 (17104–17115줄, 17127–17131줄); 8.1절 Example 8.1 p.306 (15523–15530줄); 8.2절 연습문제 5 p.321 (16289–16298줄); 5.1절 Example 5.3 의 Table 5.1 p.190 (9598–9628줄)"
    checked: original
    note: "출처 Theorem 9.2 는 고정된 실수 a, b 사이의 확률의 극한만 진술한다(p.330). 같은 절의 Example 9.3 은 1700 명에게 입학을 허락할 때 1060 명보다 많이 오는 확률 P(S_1700 ≥ 1061) 을, 1/2 보정을 한 표준화한 값 2.025 의 오른쪽 넓이 .5 − .4784 = .0216 으로 어림한다(p.332–333). 이 항목의 (4)는 그런 한쪽 꼬리의 확률의 극한을 진술한다. 9.1절 연습문제 9 는 성공 확률 .8 인 베르누이 시행에서 (a) lim P(A_n = .8), (c) lim P(S_n < .8n + .8√n) 을 묻는데(p.339), (a)는 (2)처럼 한 점의 확률이고 (c)는 √(npq) = .4√n 이므로 (3)의 엄격한 꼴을 b = 2 에 쓴 것이다. 연습문제 10 의 'not more than 931 times' 와 연습문제 13 의 'at least this many' 도 한쪽 꼬리의 확률을 묻는다(p.339). 9.1절 연습문제 1 (a), (d)(p.338)는 동전 100번에서 P(S_100 ≤ 45), P(S_100 < 57) 을 묻는데, 예시 '공정한 동전에서 앞면이 절반 이하인 확률'과 같은 n, p 의 한쪽 꼬리이다. (1)의 체비쇼프 어림은 출처 Example 8.1(p.306)이 아무 확률변수에서 평균과 표준편차의 k 배 넘게 벗어날 확률이 1/k² 이하라고 적는 것과 같은 꼴이다. 확인 질문 '(1)의 어림 1/A² 는 극한의 꼬리 2(1 − Φ(A)) 와 비교해 얼마나 큰가?'는 8.2절 연습문제 5(p.321)가 정규분포에서 P(|X| ≥ 1), P(|X| ≥ 2), P(|X| ≥ 3) 의 체비쇼프 어림을 .6827, .9545, .9973 과 견주라는 것과 같은 발상이다. 반례 'p = 1/n 이면 x_k ≤ 0 인 이항확률의 합은 1/2 로 가지 않는다'는 np 를 고정하는 포아송 근사의 경우이고, 그 n = 100 의 합은 Table 5.1(p.190)의 n = 100, p = .01 열의 j = 0, 1 두 칸 .3660, .3697 의 합이다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1 Introduction, Theorem 1 p.2 (cerf.txt 52–59줄)"
    checked: original
    note: "출처 Theorem 1 은 실수 a < b 사이의 확률의 극한을 엄격한 부등식 a < (X_1 + ⋯ + X_n − np)/√(np(1 − p)) < b 로 진술한다(p.2). 이 항목의 (2)는 끝점에 놓인 격자 점 하나의 이항확률이 0 으로 간다는 것이어서, (3)과 (4)에서 엄격한 부등식과 ≤ 가 같은 극한을 갖는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체비쇼프 꼬리 어림과 int phi = 1 이 들어오는 곳을 확인"
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $s = \sqrt{npq}$와 $x_k = (k - np)/s$는 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 것이고, $K_n$과 $P_n$은 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의 것이다. 유한집합 위의 합 $\sum_{k \in E}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하자. 실수 $b$와 자연수 $n$에 대하여 $\{0, \dots, n\}$의 원소 $k$ 가운데 $x_k \le b$인 것 전체의 집합을 $J_n(b)$, $x_k < b$인 것 전체의 집합을 $J^<_n(b)$로 쓴다. 둘 다 $\{0, \dots, n\}$의 부분집합이므로 유한집합이다. $J_n(b)$와 $J^<_n(b)$는 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다.

1. (꼬리의 어림) $A$가 양의 실수이고 $n$이 자연수이면, $\{0, \dots, n\}$의 원소 $k$ 가운데 $|x_k| \ge A$인 것 전체의 집합 위에서 $b_{n,p}(k)$를 더한 합은 $1/A^2$ 이하이다. 따라서 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의 $P_n$을 $a = -A$, $b = A$에 쓴 것은
   $$
   1 - \frac{1}{A^2} \le P_n \le 1
   $$
   을 만족한다.
2. (끝점 하나) $b$가 실수이고 $n$이 자연수이면 $J_n(b) - J^<_n(b)$, 곧 $\{0, \dots, n\}$의 원소 $k$ 가운데 $x_k = b$인 것 전체의 집합은 원소가 많아야 하나이다. $n$번째 항이
   $$
   \sum_{k \in J_n(b) - J^<_n(b)} b_{n,p}(k)
   $$
   인 수열은 $0$으로 수렴한다.
3. (한쪽 꼴) $b$가 실수이면, $n$번째 항이 $\sum_{k \in J_n(b)} b_{n,p}(k)$인 수열과 $n$번째 항이 $\sum_{k \in J^<_n(b)} b_{n,p}(k)$인 수열은 모두 $\Phi(b)$로 수렴한다.
4. (오른쪽 꼬리) $b$가 실수이면, $n$번째 항이 $\{0, \dots, n\} - J_n(b)$ 위의 합(곧 $x_k > b$인 $k$에 대한 합)인 수열과 $\{0, \dots, n\} - J^<_n(b)$ 위의 합(곧 $x_k \ge b$인 $k$에 대한 합)인 수열은 모두 $1 - \Phi(b)$로 수렴한다.
:::

:::english
The binomial distribution $b_{n,p}$ is that of the entry on Bernoulli and binomial distributions, and the standard normal density function $\varphi(x)$ and the standard normal cumulative distribution function $\Phi(x)$ are those of the entries on them. The notation $s = \sqrt{npq}$ and $x_k = (k - np)/s$ is that of the entry on the local de Moivre–Laplace theorem, and $K_n$ and $P_n$ are those of the entry on the de Moivre–Laplace theorem. Sums over finite sets $\sum_{k \in E}$ are those of the entry on sums over finite sets, and convergence of sequences is that of the entry on limits of sequences.

Let $p$ be a real number with $0 < p < 1$ and $q = 1 - p$. For a real number $b$ and a natural number $n$, let $J_n(b)$ be the set of all $k \in \{0, \dots, n\}$ with $x_k \le b$, and $J^<_n(b)$ the set of all $k \in \{0, \dots, n\}$ with $x_k < b$. Both are subsets of $\{0, \dots, n\}$, hence finite. The names $J_n(b)$ and $J^<_n(b)$ are used in this entry and where it is cited.

1. (Tail bound) If $A$ is a positive real number and $n$ is a natural number, then the sum of $b_{n,p}(k)$ over the set of all $k \in \{0, \dots, n\}$ with $|x_k| \ge A$ is at most $1/A^2$. Hence $P_n$ of the entry on the de Moivre–Laplace theorem with $a = -A$ and $b = A$ satisfies
   $$
   1 - \frac{1}{A^2} \le P_n \le 1.
   $$
2. (A single endpoint) If $b$ is a real number and $n$ is a natural number, then $J_n(b) - J^<_n(b)$, that is, the set of all $k \in \{0, \dots, n\}$ with $x_k = b$, has at most one element. The sequence whose $n$-th term is
   $$
   \sum_{k \in J_n(b) - J^<_n(b)} b_{n,p}(k)
   $$
   converges to $0$.
3. (One-sided form) If $b$ is a real number, then the sequence whose $n$-th term is $\sum_{k \in J_n(b)} b_{n,p}(k)$ and the sequence whose $n$-th term is $\sum_{k \in J^<_n(b)} b_{n,p}(k)$ both converge to $\Phi(b)$.
4. (Right tail) If $b$ is a real number, then the sequence whose $n$-th term is the sum over $\{0, \dots, n\} - J_n(b)$ (the sum over $k$ with $x_k > b$) and the sequence whose $n$-th term is the sum over $\{0, \dots, n\} - J^<_n(b)$ (the sum over $k$ with $x_k \ge b$) both converge to $1 - \Phi(b)$.
:::

## 직관

[[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]는 고정된 구간 $[a, b]$에 대해서만 말합니다. $x_k \le b$인 $k$ 전체에는 왼쪽 끝이 없지만, $x_k$가 $-A$보다 작은 $k$에 실린 이항확률은 모두 합해도 $1/A^2$ 이하이고 표준정규 밀도함수 아래의 $-A$ 왼쪽 넓이 $\Phi(-A)$도 작습니다. 그래서 $A$를 크게 고정하고 $[-A, b]$에 앞 정리를 쓰면, 버린 두 조각이 함께 작아서 한쪽 꼴이 나옵니다.

꼬리의 어림 (1)은 체비쇼프 부등식입니다. 이항분포의 분산이 $npq = s^2$이므로, $k$가 $np$에서 $As$ 이상 떨어질 확률은 $s^2/(As)^2 = 1/A^2$ 이하입니다. 이 어림은 $n$에 상관없고 표준정규 밀도함수를 쓰지 않습니다.

끝점 $b$에 격자 점이 놓이는지는 $n$마다 다르지만, 그 한 점에 실린 이항확률은 국소 극한 정리에 의해 대략 $\varphi(b)/s$이므로 $0$으로 갑니다. 그래서 극한에서는 $\le$와 $<$를 가리지 않습니다.

## 증명

:::idea
(1)은 이항분포를 따르는 확률변수에 체비쇼프 부등식을 쓴다. (2)는 국소 극한 정리의 고른 꼴로 한 점의 이항확률을 누른다. (3)은 $J_n(b)$를 $x_k < -A$인 부분과 $[-A, b]$의 $K_n$으로 나누고, 앞의 것을 (1)로, 뒤의 것을 드무아브르–라플라스 정리로, $\Phi(-A)$를 가우스 꼬리의 어림으로 누른다. (4)는 이항확률의 합이 $1$이라는 것으로 (3)에서 얻는다.
:::

:::hint
$\varepsilon$이 주어지면 $A = |b| + 1 + 3/\varepsilon$으로 잡아 보세요. 그러면 $-A < b$이고 $1/A^2$와 $\Phi(-A)$가 모두 $\varepsilon/3$보다 작습니다.
:::

:::proof
"합 (5)"처럼 쓴 것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이고, "국소 (3)"은 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의, "정리 (3)"은 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의, "밀도 (5)"는 [[standard-normal-density|표준정규 밀도함수]]의 번호이다. 아래에서 $\kappa = 1/\sqrt{2\pi}$로 둔다. 이 글자는 이 증명 안에서만 쓴다. 밀도 (5)에 의해 모든 실수 $t$에서 $0 < \varphi(t) \le \kappa$이고, $\kappa < 1$이다. $0 < pq$이므로 $0 < s$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (2)의 (iii)에 의해 $(\{0, \dots, n\}, b_{n,p})$는 이산 확률공간이고 $\sum_{k \in \{0, \dots, n\}} b_{n,p}(k) = 1$이며, [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 그 확률은 사건 $E$에서 유한 합 $\sum_{k \in E} b_{n,p}(k)$이다. 모든 $b_{n,p}(k)$는 $0$ 이상이므로, 합 (5)의 (ii)에 의해 $E \subseteq E'$이면 $\sum_{k \in E} b_{n,p}(k) \le \sum_{k \in E'} b_{n,p}(k)$이다.

**1의 증명.** 이 증명 안에서 이산 확률공간 $(\{0, \dots, n\}, b_{n,p})$의 확률을 $P$로, $j$에서의 값이 $j$인 함수 $\{0, \dots, n\} \to \mathbb{R}$를 $X$로 쓴다. 모든 $j \in \{0, \dots, n\}$에서 $\{X = j\} = \{j\}$이므로 이산 확률공간의 (1)에 의해 $P(X = j) = b_{n,p}(j)$이고, 따라서 $X$는 이항분포 $b_{n,p}$를 따른다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)에 의해 $\mathbb{E}(X) = np$이고, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $X$의 분산이 있고 $\operatorname{Var}(X) = npq = s^2$이다. $As$는 양수이므로 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 $\varepsilon = As$에 쓰면
$$
P(|X - np| \ge As) \le \frac{s^2}{A^2 s^2} = \frac{1}{A^2}
$$
이다. $0 < s$이므로 $|j - np| \ge As$인 것은 정확히 $|x_j| \ge A$일 때이고, 사건 $\{|X - np| \ge As\}$는 $\{0, \dots, n\}$의 원소 $j$ 가운데 $|x_j| \ge A$인 것 전체의 집합이다. 그 확률은 첫 문단에 의해 그 위의 $b_{n,p}(j)$의 합이므로 첫 문장이 나온다.

$a = -A$, $b = A$이면 $K_n$은 $|x_k| \le A$인 $k$ 전체이다. $\{0, \dots, n\} - K_n$은 $|x_k| > A$인 $k$ 전체이므로 $|x_k| \ge A$인 $k$ 전체에 포함되고, 그 위의 합은 $1/A^2$ 이하이다. 합 (5)의 (ii)에 의해 $P_n = 1 - \sum_{k \in \{0, \dots, n\} - K_n} b_{n,p}(k) \ge 1 - 1/A^2$이고, $K_n \subseteq \{0, \dots, n\}$이므로 $P_n \le 1$이다.

**2의 증명.** 정수 $k$에서 $x_k = b$인 것은 정확히 $k = np + bs$일 때이므로 그런 $k$는 많아야 하나이다. 이 집합을 $E_n$, 그 위의 합을 $c_n$으로 쓰면, 합 (1)의 (ii)와 (iii)에 의해 $E_n = \emptyset$이면 $c_n = 0$이고 $E_n = \{k\}$이면 $c_n = b_{n,p}(k)$이다. 어느 쪽이든 $0 \le c_n$이다.

양의 실수 $\varepsilon$이 주어졌다고 하자. 국소 (3)을 $|b| + 1$과 $1$에 쓰면 자연수 $N_1$이 있어, $n \ge N_1$이고 $|k - np| \le (|b| + 1)s$인 모든 정수 $k$에서 $|s\,b_{n,p}(k) - \varphi(x_k)| < \varphi(x_k)$, 따라서 $s\,b_{n,p}(k) < 2\varphi(x_k) \le 2\kappa$이다. $E_n = \{k\}$이면 $|k - np| = |b|s \le (|b| + 1)s$이므로, $n \ge N_1$에서 $c_n < 2\kappa/s$이다. $C = (2\kappa/\varepsilon)^2$, $N_2 = \lfloor C/(pq) \rfloor + 1$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $N_2$는 자연수이고 $n \ge N_2$에서 $s^2 = npq > C$이므로, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $s > 2\kappa/\varepsilon$이다. $N$을 $N_1$과 $N_2$ 가운데 큰 것이라 하면 $n \ge N$에서 $0 \le c_n < 2\kappa/s < \varepsilon$이다. 따라서 $(c_n)$은 $0$으로 수렴한다.

**3의 증명.** 양의 실수 $\varepsilon$이 주어졌다고 하자. $A = |b| + 1 + 3/\varepsilon$으로 두면 $|b| < A$이므로 $-A < b$이고, $1 \le A$이며 $3/\varepsilon < A$이다. 따라서 $1/A^2 \le 1/A < \varepsilon/3$이다.

$\Phi(-A)$의 어림. [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)를 $x = A$에 쓰면 $\Phi(-A) \le \varphi(A)/A \le \kappa/A < 1/A < \varepsilon/3$이고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $0 < \Phi(-A)$이다.

나누기. 이제 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의 $K_n$, $P_n$을 $a = -A$와 이 $b$에 쓰고, $L_n$을 $\{0, \dots, n\}$의 원소 $k$ 가운데 $x_k < -A$인 것 전체의 집합이라 하자. $L_n$은 이 증명 안에서만, (2)의 증명의 $E_n$, $c_n$은 그 증명 안에서만 쓰는 이름이다. $J_n(b)$는 서로소인 $L_n$과 $K_n$의 합집합이므로 합 (5)의 (ii)에 의해
$$
\sum_{k \in J_n(b)} b_{n,p}(k) = \sum_{k \in L_n} b_{n,p}(k) + P_n
$$
이다. $L_n$의 원소는 $|x_k| > A$를 만족하므로 (1)에 의해 첫 항은 $0$ 이상 $1/A^2$ 이하, 곧 $\varepsilon/3$보다 작다. 정리 (3)에 의해 자연수 $N$이 있어 $n \ge N$이면 $|P_n - (\Phi(b) - \Phi(-A))| < \varepsilon/3$이다. $n \ge N$이면 [[triangle-inequality|삼각부등식]]으로
$$
\begin{aligned}
&\Bigl|\sum_{k \in J_n(b)} b_{n,p}(k) - \Phi(b)\Bigr| \\
&\quad \le \sum_{k \in L_n} b_{n,p}(k) \\
&\qquad + \bigl|P_n - \bigl(\Phi(b) - \Phi(-A)\bigr)\bigr| \\
&\qquad + \Phi(-A)
\end{aligned}
$$
이고 오른쪽은 $\varepsilon$보다 작다. 따라서 첫 수열은 $\Phi(b)$로 수렴한다.

둘째 수열. $J^<_n(b) \subseteq J_n(b)$이므로 합 (5)의 (ii)에 의해 $\sum_{k \in J^<_n(b)} b_{n,p}(k)$는 첫 수열의 $n$번째 항에서 (2)의 수열의 $n$번째 항을 뺀 것이다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 둘째 수열은 $\Phi(b) - 0 = \Phi(b)$로 수렴한다.

**4의 증명.** 첫 문단과 합 (5)의 (ii)에 의해 $\{0, \dots, n\} - J_n(b)$ 위의 합은 $1 - \sum_{k \in J_n(b)} b_{n,p}(k)$이고, $\{0, \dots, n\} - J^<_n(b)$ 위의 합은 $1 - \sum_{k \in J^<_n(b)} b_{n,p}(k)$이다. (3)과 극한의 사칙연산의 (5)(상수 더하기)와 (2)에 의해 두 수열은 $1 - \Phi(b)$로 수렴한다.
:::

## 예시와 반례

:::example[공정한 동전에서 앞면이 절반 이하인 확률]
$p = 1/2$, $b = 0$이면 $J_n(0)$은 $k \le n/2$인 $k$ 전체, $J^<_n(0)$은 $k < n/2$인 $k$ 전체입니다. $n = 100$이면 $\sum_{k \in J_{100}(0)} b_{100,1/2}(k) \approx 0.53979$이고 $\sum_{k \in J^<_{100}(0)} b_{100,1/2}(k) \approx 0.46021$이어서, 둘의 차가 가운데 이항확률 $b_{100,1/2}(50) \approx 0.07959$입니다. $n = 10000$이면 두 합은 약 $0.50399$와 $0.49601$로 차가 $0.00798$로 줄고, (3)에 의해 둘 다 $\Phi(0) = 1/2$로 갑니다. 같은 동전에서 $b = 1$이면 $n = 100$의 합은 약 $0.86437$, $n = 10000$의 합은 약 $0.84375$이고 극한은 $\Phi(1) \approx 0.84134$입니다.
:::

:::counterexample[p = 1/n 이면 x_k ≤ 0 인 이항확률의 합은 1/2 로 가지 않는다]
$p$를 고정하지 않고 $n$마다 $p = 1/n$($n \ge 2$)으로 바꾸면 $np = 1$이므로 $x_k \le 0$인 것은 정확히 $k \le 1$일 때이고, 그 합은
$$
\begin{aligned}
&b_{n,1/n}(0) + b_{n,1/n}(1) \\
&\quad = \Bigl(1 - \frac{1}{n}\Bigr)^{n} + \Bigl(1 - \frac{1}{n}\Bigr)^{n-1}
\end{aligned}
$$
입니다. 수치로 $n = 10$에서 약 $0.73610$, $n = 100$에서 약 $0.73576$이고, [[limit-of-compound-interest|복리의 극한]]에 의해 $(1 - 1/n)^n$은 $\exp(-1)$로 가므로 합은 $2\exp(-1) \approx 0.73576$으로 갑니다. $\Phi(0) = 1/2$와 다릅니다. 이때 $s = \sqrt{1 - 1/n}$은 커지지 않아서, 증명에서 $s$를 크게 잡던 곳이 모두 막힙니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 교과서는 양쪽이 유계인 구간의 극한만 정리로 적고, 입학 정원 예처럼 한쪽 꼬리의 확률은 같은 표로 어림합니다. 이 항목은 그 한쪽 꼴을 앞 정리와 체비쇼프 부등식으로 증명합니다. (1)과 (2)의 증명은 표준정규 밀도함수의 넓이가 $1$이라는 값을 쓰지 않지만, (3)의 증명은 $\Phi(-A)$를 누를 때 [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)를 쓰고, 그 어림은 $1 - \Phi(x)$를 $\int_x^\infty \varphi$로 바꾸는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (1)을 거쳐 그 넓이가 $1$이라는 것에 기댑니다.

## 확인 질문

:::check[(1)의 어림 1/A² 는 극한의 꼬리 2(1 − Φ(A)) 와 비교해 얼마나 큰가?]
$A = 2$이면 $1/A^2 = 0.25$이고 $2(1 - \Phi(2)) \approx 0.04550$입니다. $A = 3$이면 $1/9 \approx 0.11111$이고 $2(1 - \Phi(3)) \approx 0.00270$입니다. 체비쇼프 어림은 모든 $n$에서 성립하는 대신 극한의 꼬리보다 훨씬 큽니다. 증명에서는 $A$를 크게 잡아 $1/A^2$를 작게 만들므로 이 차가 문제가 되지 않습니다.
:::

:::check[(3)에서 b 를 크게 하면 합은 1 에 가까워지는가?]
$n$마다 $\sum_{k \in J_n(b)} b_{n,p}(k) \le 1$이므로 극한 $\Phi(b)$도 $1$ 이하이고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(b)$는 $b$가 커질 때 $1$로 갑니다. 고정된 $n$에서는 $b \ge (n - np)/s$이면 $J_n(b) = \{0, \dots, n\}$이어서 합이 정확히 $1$입니다.
:::
