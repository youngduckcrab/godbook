---
title: 솔리모시의 곱셈 에너지 어림
title_en: Solymosi's Bound on Multiplicative Energy
aliases: [솔리모시 정리, 솔리모시 부등식, Solymosi's theorem, Solymosi's multiplicative energy bound]
kind: theorem
field: combinatorics
msc: ["11B30", "11B75"]
level: undergrad
summary: 양의 실수의 유한집합에서 곱셈 에너지가 덧셈집합의 크기의 제곱에 로그 크기의 수를 곱한 것을 넘지 않는다는 것을, 원점을 지나는 직선 위의 점들을 이웃한 직선끼리 더해 증명한다. 로그 대신 집합의 크기를 이진법으로 적을 때의 자릿수를 쓴다.
requires: [finite-set, sumset, additive-energy, natural-logarithm, laws-of-logarithm, prime-power-divisors, well-ordering-principle, maximum-of-finite-set, sum-over-a-finite-set, counting-by-fibres, double-counting, image-of-finite-set, subset-of-finite-set, number-groups]
proof: full
sources:
  - ref: solymosi-multiplicative-energy
    loc: "2.1절, Lemma 2.3, p. 3 (증명은 2.2절, p. 3–5)"
    checked: original
    note: "(2)는 이 보조정리에서 ⌈log |A|⌉ 를 L(n) 으로 바꾼 것이고, 증명의 줄기는 같다. 출처는 크기의 등급을 ⌈log |A|⌉ 개라고 하면서 등급에 대한 합은 i = 0 부터 ⌈log |A|⌉ 까지로 적는다. |A| 가 2의 거듭제곱이면 기울기 1 의 직선이 점을 꼭 |A| 개 가지므로 등급이 하나 더 필요하고, |A| = 1 이면 ⌈log |A|⌉ = 0 으로 나누게 된다. L(n) 은 |A| 가 2의 거듭제곱이 아니면 ⌈log₂ |A|⌉ 와 같고 거듭제곱이면 1 크다. 맨 위 직선의 점에 더하는 점은 출처와 같은 점, 곧 맨 위 직선의 점을 세로선 x = min A 로 옮긴 것이다. 이웃한 부채꼴이 서로소라는 것을 부등식으로 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$가 양의 실수의 [[finite-set|유한집합]]이고 $n = |A| \ge 1$이라 하자. 덧셈집합 $A + A$는 실수의 덧셈군에서의 [[sumset|덧셈집합]]이고, $E_{\times}(A, A)$는 $ab = a'b'$인 묶음 $(a, a', b, b')$($a, a', b, b' \in A$)의 개수, 곧 [[additive-energy|덧셈 에너지]]의 진술에서 정한 곱셈 에너지이다. $\ln$은 [[natural-logarithm|자연로그]]이다.

1. (이진 자릿수) 모든 자연수 $N$에 대하여 $2^{L-1} \le N < 2^L$인 자연수 $L$이 정확히 하나 있다. 이 $L$을 $L(N)$으로 쓴다. $N$을 이진법으로 적을 때의 자릿수이다. $m \le N$인 자연수 $m$에서 $L(m) \le L(N)$이고
   $$
   L(N) \le 1 + \frac{\ln N}{\ln 2}
   $$
   이다.
2. (솔리모시의 어림) $E_{\times}(A, A) \le 4\,L(n)\,|A + A|^2$이다.
:::

:::english
Let $A$ be a finite set of positive real numbers with $n = |A| \ge 1$. The sumset $A + A$ is taken in the additive group of real numbers, and $E_{\times}(A, A)$ is the number of quadruples $(a, a', b, b')$ ($a, a', b, b' \in A$) with $ab = a'b'$, that is, the multiplicative energy defined in the entry on additive energy. $\ln$ is the natural logarithm.

1. (Binary length) For every natural number $N$ there is exactly one natural number $L$ with $2^{L-1} \le N < 2^L$. We write $L(N)$ for this $L$; it is the number of digits of $N$ in binary. If $m \le N$ is a natural number then $L(m) \le L(N)$, and
   $$
   L(N) \le 1 + \frac{\ln N}{\ln 2}.
   $$
2. (Solymosi's bound) $E_{\times}(A, A) \le 4\,L(n)\,|A + A|^2$.
:::

## 직관

$A$의 두 원소를 좌표로 갖는 점 $n^2$개를 평면에 찍어 봅시다. $ab = a'b'$은 $\frac{a}{a'} = \frac{b'}{b}$라는 것이고, 이것은 두 점 $(a', a)$와 $(b, b')$이 원점을 지나는 같은 직선 위에 있다는 뜻입니다. 그래서 곱셈 에너지가 크다는 것은 원점을 지나는 직선 가운데 점을 많이 담은 것이 있다는 뜻입니다.

이제 덧셈을 씁니다. 두 직선 위의 점을 하나씩 골라 벡터로 더하면, 그 합은 두 직선 사이의 부채꼴 안에 놓입니다. 이웃한 두 직선마다 이렇게 하면 부채꼴이 서로 겹치지 않으므로 나온 합도 겹치지 않습니다. 그런데 합의 두 좌표는 모두 $A + A$의 원소이므로, 합은 모두 $|A + A|^2$개뿐입니다. 점을 많이 담은 직선이 많으면 이 한도를 넘게 됩니다.

직선마다 점의 개수가 들쭉날쭉한 것은 등급을 나누어 해결합니다. 점의 개수가 $1$개, $2$–$3$개, $4$–$7$개처럼 두 배 안쪽으로 비슷한 직선끼리 모으면 등급은 $L(n)$개입니다. 그 가운데 하나가 에너지의 $\frac{1}{L(n)}$ 이상을 맡습니다. 어림에 $L(n)$이 붙는 까닭입니다.

실수의 순서가 이 증명의 핵심입니다. "이웃한 직선"과 "사이의 부채꼴"은 기울기의 크기를 견줄 수 있어야 뜻이 있습니다.

## 증명

:::idea
점의 개수가 비슷한 직선들만 남기고, 이웃한 두 직선 위의 점의 합이 서로 겹치지 않는다는 것으로 $|A + A|^2$을 아래에서 누릅니다.
:::

:::hint
기울기 $\mu$인 직선 위의 점의 개수는 $a \in A$이고 $\mu a \in A$인 $a$의 개수입니다. 그 제곱을 모든 $\mu$에 걸쳐 더하면 에너지입니다.
:::

:::hint
$\mu < \mu'$이고 $a, a' > 0$이면 $\mu(a + a') < \mu a + \mu' a' < \mu'(a + a')$입니다.
:::

:::hint
맨 위 직선에는 위쪽 이웃이 없습니다. 이 직선의 점에 $(\min A, \mu x)$ 꼴의 점을 더해 보세요.
:::

:::proof
**(1)** $0$ 이상인 모든 정수 $k$에서 $k + 1 \le 2^k$이다. $k = 0$이면 $1 \le 1$이고, $k + 1 \le 2^k$이면 $k + 2 \le 2(k + 1) \le 2^{k+1}$이다. 따라서 $N < 2^N$이고, [[well-ordering-principle|정렬 원리]]에 의해 $N < 2^k$인 자연수 $k$ 가운데 가장 작은 것 $L$이 있다. $L = 1$이면 $2^{L-1} = 1 \le N$이고, $L \ge 2$이면 $L - 1$은 그런 자연수가 아니므로 $2^{L-1} \le N$이다. 곧 조건을 만족하는 $L$이 있다.

$m \le N$이고 자연수 $L$, $L'$이 $2^{L-1} \le N < 2^L$, $2^{L'-1} \le m < 2^{L'}$을 만족한다고 하자. $L < L'$이면 $L \le L' - 1$이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)) $N < 2^L \le 2^{L'-1} \le m$이 되어 모순이다. 따라서 $L' \le L$이다. $m = N$이면 $L$과 $L'$의 자리를 바꾸어도 되므로 $L = L'$이다. 이것이 유일성이고, 그러면 앞의 결론은 $L(m) \le L(N)$이다. 끝으로 $2^{L(N)-1} \le N$이므로 자연로그의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $(L(N) - 1)\ln 2 \le \ln N$이다. $\ln 2 > 0$으로 나눈다.

**(2)** $L = L(n)$으로 쓴다. 양의 실수 $\mu$에 대하여
$$
\begin{aligned}
A_\mu &= \{a \in A : \mu a \in A\}, \\
\rho(\mu) &= |A_\mu|
\end{aligned}
$$
라 하고, $\rho(\mu) \ge 1$인 $\mu$ 전체의 집합을 $Q$라 하자. $Q$는 $A$의 두 원소의 몫 $a'a^{-1}$ 전체의 집합이므로 유한집합이다. $a$에 $(\mu a, a)$를 대응시키면 $A_\mu$의 원소와, $a'a^{-1} = \mu$인 쌍 $(a', a) \in A \times A$가 하나씩 짝지어진다. 따라서 덧셈 에너지의 (1)의 (iii)을 곱셈군 $\mathbb{R} - \{0\}$([[number-groups|수로 이루어진 군]]의 (3))에서 쓰면
$$
E_{\times}(A, A) = \sum_{\mu \in Q} \rho(\mu)^2
$$
이다. $E = E_{\times}(A, A)$로 쓴다. 덧셈 에너지의 (3)의 (i)에 의해 $E \ge n^2 > 0$이다.

**등급.** $\mu \in Q$이면 $1 \le \rho(\mu) \le n < 2^L$이다. (1)에 의해 $2^i \le \rho(\mu) < 2^{i+1}$인 $0$ 이상인 정수 $i$가 정확히 하나 있고, $2^i \le n < 2^L$이므로 $i \le L - 1$이다. $0 \le i \le L - 1$마다 그런 $\mu$의 집합을 $Q_i$라 하면 $E$는 $L$개의 수 $\sum_{\mu \in Q_i} \rho(\mu)^2$의 합이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)). $L$개의 수가 모두 $E/L$보다 작으면 합이 $E$보다 작으므로,
$$
\sum_{\mu \in Q_i} \rho(\mu)^2 \ge \frac{E}{L}
$$
인 $i$가 있다. 이 $i$를 정해 둔다. $E > 0$이므로 $Q_i \ne \emptyset$이다. $t = |Q_i|$라 하고 $Q_i$의 원소를 작은 것부터 $\mu_1 < \mu_2 < \dots < \mu_t$로 늘어놓는다.

**이웃한 직선의 점의 합.** $1 \le j \le t - 1$에 대하여
$$
\begin{aligned}
T_j = \{&(a + a',\ \mu_j a + \mu_{j+1} a') : \\
&a \in A_{\mu_j},\ a' \in A_{\mu_{j+1}}\}
\end{aligned}
$$
라 하자. $a$, $a'$, $\mu_j a$, $\mu_{j+1} a'$은 모두 $A$의 원소이므로 $T_j \subseteq (A + A) \times (A + A)$이다. $(u, v) = (a + a', \mu_j a + \mu_{j+1} a')$이면 $v - \mu_j u = (\mu_{j+1} - \mu_j)a'$이다. $\mu_{j+1} - \mu_j \ne 0$이므로 $(u, v)$는 $a'$을 정하고 따라서 $a = u - a'$도 정한다. 그러므로
$$
|T_j| = \rho(\mu_j)\,\rho(\mu_{j+1}) \ge 2^i \cdot 2^i = 4^i
$$
이다([[image-of-finite-set|유한집합의 상]]의 (2)와 [[double-counting|두 가지로 세기]]의 (4)). 또 $a, a' > 0$이고 $\mu_j < \mu_{j+1}$이므로 $T_j$의 모든 원소 $(u, v)$에서
$$
\mu_j u < v < \mu_{j+1} u
$$
이다. 이 부등식을 (가)라 하자.

**맨 위 직선.** $a_1 = \min A$라 하고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1))
$$
\begin{aligned}
T_t = \{&(a + a_1,\ \mu_t a + \mu_t x) : \\
&a \in A_{\mu_t},\ x \in A_{\mu_t}\}
\end{aligned}
$$
라 하자. $a$, $a_1$, $\mu_t a$, $\mu_t x$는 모두 $A$의 원소이므로 $T_t \subseteq (A + A) \times (A + A)$이다. $T_t$의 원소의 첫째 성분은 $a$를 정하고, 그러면 둘째 성분은 $x$를 정하므로 $|T_t| = \rho(\mu_t)^2 \ge 4^i$이다. $(u, v) \in T_t$이면 $u > 0$이고 $x \ge a_1$이므로
$$
v = \mu_t(a + x) \ge \mu_t(a + a_1) = \mu_t u
$$
이다. 이 부등식을 (나)라 하자.

**마무리.** $T_1, \dots, T_t$는 서로소이다. $(u, v) \in T_j$이고 $j < k \le t$라 하자. $j \le t - 1$이므로 (가)에 의해 $v < \mu_{j+1}u \le \mu_k u$이다. $T_k$의 원소라면 $k < t$일 때는 (가)에 의해, $k = t$일 때는 (나)에 의해 $v \ge \mu_k u$이어야 하므로 $(u, v) \notin T_k$이다. 따라서 [[counting-by-fibres|섬유로 나누어 세기]]의 (4)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해
$$
t \cdot 4^i \le \sum_{j=1}^{t} |T_j| \le |A + A|^2
$$
이다. 한편 $\mu \in Q_i$이면 $\rho(\mu)^2 < 4^{i+1}$이므로
$$
\begin{aligned}
\frac{E}{L} &\le \sum_{\mu \in Q_i} \rho(\mu)^2 \le t \cdot 4^{i+1} \\
&= 4 \cdot t \cdot 4^i \le 4\,|A + A|^2
\end{aligned}
$$
이다. 양변에 $L$을 곱한다. $t = 1$이면 $T_t$ 하나만으로 같은 부등식을 얻는다.
:::

## 예시와 반례

:::example[처음 네 자연수]
$A = \{1, 2, 3, 4\}$이면 $n = 4$이고 $2^2 \le 4 < 2^3$이므로 $L(4) = 3$입니다. 곱 $1, 9, 16$은 표현의 수가 $1$, 곱 $2, 3, 6, 8, 12$는 $2$, 곱 $4$는 $3$입니다. 따라서 $E_{\times}(A, A) = 3 + 20 + 9 = 32$입니다. $A + A = \{2, \dots, 8\}$은 원소가 $7$개이므로 (2)의 오른쪽은 $4 \cdot 3 \cdot 49 = 588$입니다.
:::

:::example[직선이 하나뿐인 등급]
$A = \{1, 2, 3, 4\}$에서 기울기 $1$인 직선은 점을 $4$개, 기울기 $2$와 $\frac{1}{2}$인 직선은 $2$개씩, 나머지 여덟 직선은 $1$개씩 담습니다. $16 + 2 \cdot 4 + 8 \cdot 1 = 32$로 위의 값과 같습니다. 점이 $4$–$7$개인 등급에는 기울기 $1$인 직선 하나뿐이고, 이때 증명의 $t$는 $1$입니다.
:::

:::counterexample[음수를 넣으면 부채꼴 밖으로 나가는 예]
증명은 $A$의 원소가 양수라는 것을 (가)에서 씁니다. 기울기 $1$인 직선 위의 점 $(1, 1)$과 기울기 $2$인 직선 위의 점 $(-2, -4)$를 더하면 $(-1, -3)$입니다. $\frac{-3}{-1} = 3$은 $1$과 $2$ 사이의 기울기가 아닙니다. 원소의 부호가 섞이면 이웃한 두 직선의 점의 합이 두 직선 사이에 머무르지 않을 수 있습니다.
:::

## 확인 질문

:::check[$n = 1000$이면 $L(n)$은 얼마인가요?]
$2^9 = 512 \le 1000 < 1024 = 2^{10}$이므로 $L(1000) = 10$입니다.
:::

:::check[원소가 하나인 집합에서 (2)는 무엇을 말하나요?]
$E_{\times}(A, A) = 1$, $L(1) = 1$, $|A + A| = 1$이므로 $1 \le 4$입니다.
:::
