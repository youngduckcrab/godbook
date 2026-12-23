---
title: 브루크–라이저 정리
title_en: Bruck–Ryser Theorem
aliases: [브룩–라이저 정리, 유한 사영평면의 위수에 관한 정리, Bruck-Ryser theorem]
kind: theorem
field: combinatorics
msc: ["05B25", "51E15", "11E12"]
level: undergrad
summary: 4로 나눈 나머지가 1이나 2인 n에 대하여 위수 n인 유한 사영평면이 있으면 n은 두 제곱수의 합이다. 그래서 위수 6, 14, 21, 22인 유한 사영평면은 없다. 증명은 점과 직선의 결합행렬이 주는 이차형식의 동치에 네 제곱수 정리와 비트의 소거 정리를 쓴다.
proof: full
requires: [finite-projective-plane, congruence-modulo-n, prime-number, primes-of-form-4x-minus-1, rational-numbers-field, sum-of-two-squares-for-primes, sum-of-two-squares-theorem, linear-maps-over-a-field, dimension-over-a-field, matrix-over-a-ring, invertible-matrix-over-a-field, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, hyperbolic-plane, witt-cancellation-theorem, four-square-theorem, sums-of-rational-squares]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절, Theorem 31과 그 증명, p.18. 준비는 Proposition 28–Theorem 30, p.16–18. 4절 첫 문단, p.15"
    checked: original
    note: "(1)의 진술은 출처의 것이다. 출처는 nI + J 를 대각형 [(n + 1)², n, …, n] 으로 바꾸고 소수마다 하세–민코프스키 불변량을 계산해 단위행렬의 것과 견준다. 이 항목은 이 불변량을 쓰지 않고 네 제곱수 정리와 소거 정리로 증명한다. 출처의 증명도 끝에서 nx² = y² + z² 의 해가 있다는 것을 n 이 두 제곱수의 합이라는 것과 잇는다. p.15 는 이런 조건이 필요조건일 뿐 충분조건이 아니라고 적고, '(1)의 역으로 읽기'가 같은 점을 다룬다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "1절, p.2(Theorem 2 포함)와 p.4. 막히는 위수는 4.1절 끝, p.18. 4.2절, p.18–19"
    checked: original
    note: "p.4 는 많은 저자가 비트의 소거 보조정리와 라그랑주의 네 제곱수 정리를 쓰는 홀(Hall)의 길을 따른다고 적는다. 이 항목의 증명도 이 두 정리를 쓴다. (2)의 조건과 6, 14, 21, 22, 30 은 p.18 의 정리 뒤 문단에 있다. (3)은 p.2 가 브루크와 라이저의 동기로 적은 것, 곧 사영평면이 있을 수 없는 경우가 끝없이 많다는 것에 해당한다. 촐라와의 공동 연구로 대칭 설계까지 넓혔다는 것은 p.2 와 4.2절 첫 문장에 있고, p.4 의 문장과 함께 역사와 맥락의 근거이다. Theorem 2 에서 k − λ = n, λ = 1 로 두면 n 을 4 로 나눈 나머지가 1 이나 2 일 때 x² + z² = ny² 의 자명하지 않은 정수해가 있다는 조건이 되고, 이것이 (1)에 해당한다."
  - ref: bright-et-al-lam-problem
    loc: "2.2절, p.2. 참고 문헌의 Bruck and Ryser, p.8"
    checked: original
    note: "위수 6 을 비롯한 몇 위수가 브루크와 라이저의 1949년 논문으로 배제되었다고 적는다. 역사와 맥락의 근거이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절의 Remark 1.1, p.8–9. 1.4절 Directions for further research 의 Problem 1.6, p.24"
    checked: original
    note: "n 을 4 로 나눈 나머지가 1 이나 2 이고 두 제곱수의 합이 아니면 위수 n 인 유한 사영평면이 없다는 꼴로, 증명 없이 적는다. (1)의 대우이다. 이 정리로 막히지 않으면서 소수의 거듭제곱도 아닌 가장 작은 수가 10 이고 다음으로 살필 수가 12 라고도 적는데, '(1)의 역으로 읽기'와 위수 12 에 관한 확인 질문이 다루는 수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"위수 $n$인 유한 사영평면"은 [[finite-projective-plane|유한 사영평면]]의 것이고 $n \ge 2$이다. "두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 것이고($0^2$도 제곱수로 친다), 자연수에서 소수의 지수는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 것이다. 합동은 [[congruence-modulo-n|합동]]의 것이다. 다음이 성립한다.

1. (**브루크–라이저 정리**) $n \equiv 1 \pmod 4$이거나 $n \equiv 2 \pmod 4$이고 위수 $n$인 유한 사영평면이 있으면, $n$은 두 제곱수의 합이다.
2. (막히는 위수) $n \equiv 1 \pmod 4$이거나 $n \equiv 2 \pmod 4$이고, $p \equiv 3 \pmod 4$이며 $n$에서 $p$의 지수가 홀수인 [[prime-number|소수]] $p$가 있으면, 위수 $n$인 유한 사영평면은 없다.
3. (끝없이 많다) $p$가 $p \equiv 3 \pmod 4$인 소수이면 위수 $2p$인 유한 사영평면은 없다. 또 $k$가 자연수이고 $p_1, \dots, p_k$가 소수이면, $p_1, \dots, p_k$ 어느 것과도 다르고 위수 $2p$인 유한 사영평면이 없는 소수 $p$가 있다.
:::

:::english
Here $n \ge 2$, a sum of two squares may use $0^2$, and the exponent of a prime in a natural number is that of the entry on the sum of two squares theorem. The following hold.

1. (**Bruck–Ryser theorem**) If $n \equiv 1 \pmod 4$ or $n \equiv 2 \pmod 4$, and there is a finite projective plane of order $n$, then $n$ is a sum of two squares.
2. (Excluded orders) If $n \equiv 1 \pmod 4$ or $n \equiv 2 \pmod 4$, and there is a prime $p \equiv 3 \pmod 4$ whose exponent in $n$ is odd, then there is no finite projective plane of order $n$.
3. (Endlessly many) If $p$ is a prime with $p \equiv 3 \pmod 4$, then there is no finite projective plane of order $2p$. Moreover, if $k$ is a natural number and $p_1, \dots, p_k$ are primes, then there is a prime $p$, different from all of $p_1, \dots, p_k$, such that there is no finite projective plane of order $2p$.
:::

## 직관

위수 $6$인 평면이 있는지 알아보려고 점 $43$개와 직선 $43$개를 놓는 방법을 모두 해 볼 수는 없습니다. 이 정리는 배치를 하나도 살펴보지 않고, 평면이 있다면 성립해야 하는 등식 하나에서 모순을 얻습니다.

그 등식은 점과 직선의 결합행렬 $N$에 관한 $NN^T = nI_v + J_v$입니다. 이차형식으로 읽으면, 제곱의 합 $\sum u_i^2$의 변수를 유리수 계수로 바꾸어 $n \sum u_i^2 + \bigl(\sum u_i\bigr)^2$을 만들 수 있다는 뜻입니다. 이제 이차형식의 이론만 남습니다. 계수를 맞추어 정리하면 $\mathsf{q}[1, \dots, 1, n, -1]$과 $\mathsf{q}[n, \dots, n, -n]$이 동치라는 말이 되고, 앞의 것에는 $1$이 $v$개, 뒤의 것에는 $n$이 $v + 1$개 있습니다.

네 제곱수 정리는 $n$ 네 개를 $1$ 네 개로 바꾸어 줍니다. $v + 1$이 $4$의 배수이면 $n$이 모두 $1$로 바뀌고, 양쪽의 $1$을 $v$개씩 지우면 두 변수의 이차형식만 남습니다. 큰 배치의 문제가 $n = a^2 + b^2$이라는 작은 방정식으로 줄어드는 것입니다.

$v + 1 = n^2 + n + 2$가 $4$의 배수인 것은 $n$을 $4$로 나눈 나머지가 $1$이나 $2$일 때입니다. 나머지가 $0$이나 $3$이면 넷씩 묶고 $n$이 두 개 남습니다. 그때 같은 방법으로 얻는 것은 $\mathsf{q}[1, -1]$과 $\mathsf{q}[n, -n]$이 동치라는 말인데, 이것은 [[hyperbolic-plane|쌍곡평면]]의 (1)의 (i)에 의해 $n$이 무엇이든 참이어서 아무것도 막지 못합니다.

## 증명

:::idea
점과 직선의 결합행렬의 등식에 변수를 두 개 더해 $\mathsf{q}[1, \dots, 1, n, -1]$과 $\mathsf{q}[n, \dots, n, n, -n]$의 동치를 얻는다. 넷씩 묶어 $n$을 $1$로 바꾸고 공통인 $1$을 지우면 $\mathsf{q}[n, -1]$과 $\mathsf{q}[1, -n]$이 동치이다.
:::

:::hint
$v + n = (n + 1)^2$입니다. $n \sum u_i^2 + \bigl(\sum u_i\bigr)^2 - z^2$에서 $u_i$를 모두 같은 양만큼 옮기고 $z$를 $\sum u_i$에 맞추어 옮겨 섞인 항을 없애 보세요.
:::

:::hint
$n = a^2 + b^2 + c^2 + d^2$이면 [[four-square-theorem|라그랑주의 네 제곱수 정리]]의 (3)의 행렬 $E$가 $E^T E = nI_4$를 만족합니다. 이것은 어떤 두 이차형식의 동치입니까?
:::

:::hint
$\mathsf{q}[n, -1]$과 $\mathsf{q}[1, -n]$이 동치이면 두 이차형식이 갖는 값의 집합이 같습니다. 오른쪽은 $1$을 값으로 갖습니다.
:::

:::proof
이차형식은 모두 $\mathbb{Q}$ 위의 것이고, 대각형 $\mathsf{q}[a_1, \dots, a_m]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. 같은 계수가 이어질 때 그 개수를 말로 적는다.

**(1)의 증명.** $(X, \mathcal{L})$이 위수 $n$인 유한 사영평면이고 $v = n^2 + n + 1$이라 하자. [[finite-projective-plane|유한 사영평면]]의 (7)처럼 점과 직선을 늘어놓고 점과 직선의 결합행렬 $N$을 잡는다.

*첫째, 동치 하나.* $f$는 $1$이 $v$개인 $\mathsf{q}[1, \dots, 1, n, -1]$, $g$는 $n$이 $v + 1$개인 $\mathsf{q}[n, \dots, n, -n]$이라 하자. 둘 다 $\mathbb{Q}^{v+2}$ 위의 이차형식이다. $\mathbb{Q}^{v+2}$의 원소를 $y = (y_1, \dots, y_{v+1}, w)$로 쓰고
$$
\begin{aligned}
t &= \frac{w}{n + 1}, \\
u_i &= y_i + t \quad (1 \le i \le v), \\
\sigma &= \sum_{i=1}^{v} u_i, \qquad z = \sigma + nt
\end{aligned}
$$
로 두자. $u = (u_1, \dots, u_v) \in \mathbb{Q}^v$이다. 처음 $v$개의 성분이 $N^T u$의 성분이고 그다음 성분이 차례로 $y_{v+1}$, $z$인 $\mathbb{Q}^{v+2}$의 원소를 $Ty$라 하자. 각 성분이 $y$의 성분의 일차식이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (8)에 의해 $T : \mathbb{Q}^{v+2} \to \mathbb{Q}^{v+2}$는 선형사상이다. 유한 사영평면의 (7)의 (ii)에 의해
$$
\begin{aligned}
f(Ty) &= \sum_{j=1}^{v} (N^T u)_j^2 + n y_{v+1}^2 - z^2 \\
&= n \sum_{i=1}^{v} u_i^2 + \sigma^2 \\
&\quad + n y_{v+1}^2 - (\sigma + nt)^2 \\
&= n \sum_{i=1}^{v} u_i^2 + n y_{v+1}^2 \\
&\quad - 2nt\sigma - n^2 t^2
\end{aligned}
$$
이다. $s = \sum_{i=1}^{v} y_i$라 하면 $\sigma = s + vt$이고 $\sum_{i=1}^{v} u_i^2 = \sum_{i=1}^{v} y_i^2 + 2ts + vt^2$이다. 이것을 넣으면 $ts$의 계수는 $2n - 2n = 0$이고, $t^2$의 계수는
$$
\begin{aligned}
nv - 2nv - n^2 &= -n(v + n) \\
&= -n(n + 1)^2
\end{aligned}
$$
이다. $(n + 1)^2 t^2 = w^2$이므로
$$
f(Ty) = n \sum_{i=1}^{v+1} y_i^2 - n w^2 = g(y)
$$
이다. $T$는 동형사상이다. $Ty = 0$이라 하자. $N^T u = 0$이고 유한 사영평면의 (7)의 (iii)에 의해 $N^T$은 가역이므로 $u = 0$이고 $\sigma = 0$이다. $z = 0$에서 $nt = 0$, 곧 $t = 0$이고 $w = 0$이다. 따라서 $y_i = u_i - t = 0$이고, $y_{v+1} = 0$이다. 곧 $T$의 핵은 $\{0\}$이고, 정의역과 공역의 차원이 같으므로([[dimension-over-a-field|체 위의 차원]]의 (6)) 선형사상과 핵의 (2)와 (6)에 의해 $T$는 동형사상이다. 그러므로 $f$와 $g$는 [[equivalent-quadratic-forms|동치]]이다.

*둘째, $n$을 $1$로 바꾸기.* 네 제곱수 정리의 (1)에 의해 $n = a^2 + b^2 + c^2 + d^2$인 정수 $a$, $b$, $c$, $d$가 있고, 그 (3)의 (i)에 의해 $E^T I_4 E = nI_4$인 가역행렬 $E \in M_{4 \times 4}(\mathbb{Q})$가 있다. $\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[n, n, n, n]$의 표준기저에 관한 대칭행렬은 $I_4$와 $nI_4$이므로 이차형식의 동치의 (5)의 (i)에 의해 두 이차형식은 동치이다.

$v + 1$은 $4$의 배수이다. $n = 4k + 1$이면 $v + 1 = n^2 + n + 2 = 4(4k^2 + 3k + 1)$이고, $n = 4k + 2$이면 $v + 1 = 4(4k^2 + 5k + 2)$이다. 따라서 $n$이 $v + 1$개인 $\mathsf{q}[n, \dots, n]$은, 넷씩 묶어 대각화의 (4)의 (iv)를 되풀이해 쓰면 $1$이 $v + 1$개인 $\mathsf{q}[1, \dots, 1]$과 동치이다. $-n$을 덧붙이면 $g$는 $1$이 $v + 1$개인 $\mathsf{q}[1, \dots, 1, -n]$과 동치이다.

*셋째, 지우기.* 첫째와 둘째에 의해, $1$이 $v$개인 $\mathsf{q}[1, \dots, 1, n, -1]$과, 처음의 $1$이 $v$개이고 그 뒤에 $1$, $-n$이 이어지는 $\mathsf{q}[1, \dots, 1, 1, -n]$은 동치이다. 계수가 모두 $0$이 아니므로 [[witt-cancellation-theorem|비트의 소거 정리]]의 (2)에서 처음 $v$개를 지워 $\mathsf{q}[n, -1]$과 $\mathsf{q}[1, -n]$이 동치임을 얻는다.

*넷째, 두 제곱수.* $\mathsf{q}[1, -n](1, 0) = 1$이므로 이차형식의 동치의 (3)의 (ii)에 의해 $n\alpha^2 - \beta^2 = 1$인 [[rational-numbers-field|유리수]] $\alpha$, $\beta$가 있다. $\alpha = 0$이면 $-\beta^2 = 1$이 되어 모순이므로 $\alpha \ne 0$이고
$$
n = \Bigl(\frac{1}{\alpha}\Bigr)^2 + \Bigl(\frac{\beta}{\alpha}\Bigr)^2
$$
이다. $n$은 두 개의 유리수의 제곱의 합이므로 [[sums-of-rational-squares|유리수의 제곱의 합]]의 (1)에 의해 두 정수의 제곱의 합이다.

**(2)의 증명.** 위수 $n$인 유한 사영평면이 있으면 (1)에 의해 $n$은 두 제곱수의 합이다. 두 제곱수의 합 정리의 (2)에 의해 $n$에서 $p$의 지수는 짝수이고, 이것은 가정과 어긋난다.

**(3)의 증명.** $p = 4k + 3$이면 $2p = 8k + 6 \equiv 2 \pmod 4$이다. $2p = p \cdot 2$이고 $p \ge 3$은 $2$를 나누지 않으므로 $2p$에서 $p$의 지수는 $1$이다. (2)를 $n = 2p$에 쓴다. 소수 $p_1, \dots, p_k$가 주어지면 [[primes-of-form-4x-minus-1|4x − 1 꼴의 소수]]에 의해 이들과 다르고 $p \equiv 3 \pmod 4$인 소수 $p$가 있다.
:::

## 예시와 반례

:::example[위수 6]
$6 \equiv 2 \pmod 4$이고 $6 = 2 \cdot 3$에서 $3$의 지수는 $1$입니다. (2)에 의해 점이 $43$개이고 직선마다 점이 $7$개인 유한 사영평면은 없습니다. 직접 보아도 $6 - 0^2$, $6 - 1^2$, $6 - 2^2$, 곧 $6$, $5$, $2$는 모두 제곱수가 아닙니다.
:::

:::example[60보다 작은 막히는 위수]
$2 \le n < 60$인 $n$ 가운데 (2)가 막는 것은 다음 열한 개입니다.

$$
\begin{aligned}
&6,\ 14,\ 21,\ 22,\ 30,\ 33, \\
&38,\ 42,\ 46,\ 54,\ 57
\end{aligned}
$$

$54 = 2 \cdot 3^3$에서는 $3$의 지수가 $3$이어서 막힙니다. $18 = 2 \cdot 3^2 = 3^2 + 3^2$에서는 $3$의 지수가 $2$여서 막히지 않습니다.
:::

:::counterexample[나머지에 관한 가정을 뺀 (1)]
$3$은 두 제곱수의 합이 아니지만 위수 $3$인 유한 사영평면은 있습니다. $\{0, 1, 3, 9\}$의 네 수에 같은 정수를 더하고 $13$으로 나눈 나머지를 모은 집합 열세 개를 직선으로 하면 됩니다. 서로 다른 두 수의 차를 $13$으로 나눈 나머지는

$$
\begin{aligned}
&1,\ 3,\ 9,\ 2,\ 8,\ 6, \\
&12,\ 10,\ 4,\ 11,\ 5,\ 7
\end{aligned}
$$

로, $1$부터 $12$까지가 꼭 한 번씩 나옵니다. 그래서 서로 다른 두 점을 지나는 직선이 정확히 하나입니다. $3 \equiv 3 \pmod 4$이므로 (1)과 어긋나지 않습니다. 증명에서는 $v + 1 = 14$가 $4$의 배수가 아니어서 둘째 단계가 멈춥니다.
:::

:::counterexample[(1)의 역으로 읽기]
$10 \equiv 2 \pmod 4$이고 $10 = 1^2 + 3^2$이므로 (1)은 위수 $10$을 막지 않습니다. 그렇다고 위수 $10$인 유한 사영평면이 있다는 뜻은 아닙니다. 이 정리는 평면이 있을 때 성립해야 하는 조건 하나를 말할 뿐이고, 조건이 맞을 때 평면을 만들어 주지 않습니다.
:::

## 역사와 맥락

Bright 등의 논문은 위수 $6$을 비롯한 몇 위수가 브루크(Bruck)와 라이저(Ryser)의 1949년 논문으로 배제되었다고 적습니다. Gnilke 등의 논문에 따르면 이 결과는 뒤에 촐라(Chowla)와의 공동 연구에서 더 일반적인 결합 구조인 대칭 설계로 넓혀졌고, 많은 저자가 비트의 소거 보조정리와 라그랑주의 네 제곱수 정리를 쓰는 홀(Hall)의 방식을 따릅니다.

## 확인 질문

:::check[위수 $12$인 유한 사영평면에 관해 이 정리는 무엇을 말합니까?]
아무것도 말하지 않습니다. $12$에서 $3$의 지수는 $1$이고 $12$는 두 제곱수의 합이 아니지만, $12 \equiv 0 \pmod 4$이므로 (1)과 (2)의 가정이 성립하지 않습니다.
:::

:::check[증명의 셋째 단계에서 $v$개의 $1$을 지울 때 소거 정리가 없다면 무엇이 문제입니까?]
두 이차형식이 동치라는 것은 변수 전체를 한꺼번에 바꾸는 동형사상이 있다는 뜻일 뿐입니다. 그 사상이 처음 $v$개의 변수를 처음 $v$개의 변수로 보낸다는 보장이 없으므로, 같은 계수가 앞에 있다는 것만 보고 뒤의 두 변수를 떼어 견줄 수 없습니다. 소거 정리는 그런 사상이 아니어도 남은 두 이차형식이 동치임을 보장합니다.
:::
