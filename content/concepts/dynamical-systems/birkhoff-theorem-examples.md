---
title: 시간 평균의 극한의 예
title_en: Examples of Limits of Time Averages
aliases: [버코프 정리의 예, 주기점의 시간 평균, 유리수 회전의 시간 평균, 섞은 베르누이 확률의 빈도, examples for the Birkhoff ergodic theorem, time averages at periodic points]
kind: theorem
field: dynamical-systems
msc: ["37A30", "37A05", "37A50"]
level: undergrad
summary: "궤도가 결국 되풀이되는 점에서 시간 평균의 극한을 구하고, 유리수만큼의 회전과 b배 사상에 쓴다. 치우친 동전 두 개 가운데 하나를 골라 계속 던지는 확률에서는 한 글자의 비율이 거의 모든 열에서 두 값 가운데 하나로 수렴한다는 것을 증명한다."
requires: [birkhoff-theorem-for-simple-functions, birkhoff-ergodic-theorem, measure-preserving-map, measure-preserving-map-examples, ergodic-map-examples, stationary-measure-on-sequences, probability-on-infinite-sequences, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, algebra-of-intervals-in-unit-interval, coprime-divides-product, pigeonhole-principle, integral-on-a-set-algebra, time-average-equals-space-average]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "1.2.2소절 (p.6), 4.1절 Periodic orbits (p.15), 7.5절 Theorem 7.7 (p.35), 8.1.1소절 Exercise 8.4 (p.45), 8.2절 Corollary 8.7 (p.48)"
    checked: original
    note: "Theorem 7.7 은 예들이 보여 주는 정리이다. 4.1절은 제자리로 돌아오는 점의 궤도 한 바퀴에 고르게 준 확률을 정의한다. (1)에서 m = 0 일 때의 극한이 이 확률로 f 를 평균한 값이다. 6쪽은 방문 비율이 점마다 다를 수 있다고 적고, (3)이 그런 예이다. Exercise 8.4 는 유리수만큼의 회전이 에르고딕이 아니라는 것이고, (2)는 이때의 극한을 구한 것이다. Corollary 8.7 은 에르고딕이 아닌 불변 확률이 서로 다른 두 불변 확률의 가중 평균이라는 것과 같다는 정리이고, (4)의 확률은 그런 평균이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]], 그 극한 $\operatorname{Av}_\infty f$(극한이 없는 점에서는 $0$)는 [[birkhoff-theorem-for-simple-functions|단순함수의 버코프 정리]]의 것이다. 회전 $R_\alpha$와 $b$배 사상 $T_b$는 [[measure-preserving-map-examples|보측변환의 예]], $S^{\mathbb{N}}$과 $\mathcal{C}_S$, $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]], $\operatorname{shift}$와 베르누이 확률은 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이고, $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다.

(1)–(3)의 $f$는 적분가능하다고 가정하지 않는 아무 실숫값 함수이고, 등식은 거의 모든 점이 아니라 적힌 모든 점에서 성립한다.

1. (결국 되풀이되는 점) $T : X \to X$가 함수이고 $f : X \to \mathbb{R}$이며, $x \in X$와 정수 $m \ge 0$, 자연수 $d$에 대하여 $T^{m+d}(x) = T^m(x)$라 하자. 그러면 $\operatorname{Av}_n f(x)$는 수렴하고
   $$
   \operatorname{Av}_\infty f(x) = \frac{1}{d} \sum_{k=0}^{d-1} f(T^{m+k}(x))
   $$
   이다.
2. (유리수만큼의 회전) $q$가 자연수이고 $p$가 $q$와 서로소인 정수이면, $T = R_{p/q}$와 모든 $f : [0, 1) \to \mathbb{R}$, 모든 $x \in [0, 1)$에서
   $$
   \operatorname{Av}_\infty f(x) = \frac{1}{q} \sum_{j=0}^{q-1} f(R_{j/q}(x))
   $$
   이다.
3. (b배 사상의 특별한 점) $b$가 $2$ 이상인 자연수이고 $T = T_b$, $f : [0, 1) \to \mathbb{R}$라 하자.
   - (i) $m$이 $0$ 이상인 정수이고 $j$가 $0 \le j < b^m$인 정수이면 $\operatorname{Av}_\infty f\bigl(\frac{j}{b^m}\bigr) = f(0)$이다.
   - (ii) $x \in [0, 1)$이 유리수이면 $T_b^{m+d}(x) = T_b^m(x)$인 정수 $m \ge 0$과 자연수 $d$가 있다. 따라서 $\operatorname{Av}_n f(x)$는 수렴하고 극한은 (1)의 식이다.
4. (두 동전 가운데 하나) $S = \{1, 2\}$이고 $\mu$가 [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (4)의 확률이라 하자. 곧 $\rho_1(1) = \frac{1}{3}$, $\rho_1(2) = \frac{2}{3}$, $\rho_2(1) = \frac{2}{3}$, $\rho_2(2) = \frac{1}{3}$이고 $\mu$는 두 베르누이 확률의 평균이다. $T = \operatorname{shift}$이고 $h = \operatorname{Av}_\infty \chi_{[1]}$이라 하면, $\mu$-거의 모든 $x$에서 처음 $n$글자 가운데 $1$의 비율이 $h(x)$로 수렴하고 $h(x)$는 $\frac{1}{3}$이거나 $\frac{2}{3}$이다. $\int h\,d\mu = \frac{1}{2}$이고, $\mu$-거의 모든 $x$에서 $h(x) = c$인 실수 $c$는 없다.
:::

:::english
The time averages $\operatorname{Av}_n f$ are as in the entry on measure-preserving maps, and their limit $\operatorname{Av}_\infty f$ (equal to $0$ at points without a limit) is as in the entry on Birkhoff's theorem for simple functions. The rotations $R_\alpha$ and the times $b$ maps $T_b$ are as in the entry on examples of measure-preserving maps, $S^{\mathbb{N}}$, $\mathcal{C}_S$ and $[u]$ as in the entry on probabilities on spaces of infinite sequences, $\operatorname{shift}$ and Bernoulli probabilities as in the entry on stationary probabilities on sequences and the shift, and "$\mu$-almost everywhere" as in the entry on null sets for a set-algebra probability space.

In (1)–(3), $f$ is an arbitrary real-valued function, not assumed to be integrable, and the equalities hold at all the points indicated, not just at almost every point.

1. (Eventually repeating points) Let $T : X \to X$ be a function, $f : X \to \mathbb{R}$, and let $x \in X$, an integer $m \ge 0$ and a natural number $d$ satisfy $T^{m+d}(x) = T^m(x)$. Then $\operatorname{Av}_n f(x)$ converges and
   $$
   \operatorname{Av}_\infty f(x) = \frac{1}{d} \sum_{k=0}^{d-1} f(T^{m+k}(x)).
   $$
2. (Rational rotations) If $q$ is a natural number and $p$ is an integer coprime to $q$, then for $T = R_{p/q}$, every $f : [0, 1) \to \mathbb{R}$ and every $x \in [0, 1)$,
   $$
   \operatorname{Av}_\infty f(x) = \frac{1}{q} \sum_{j=0}^{q-1} f(R_{j/q}(x)).
   $$
3. (Special points of the times $b$ map) Let $b$ be a natural number $\ge 2$, $T = T_b$ and $f : [0, 1) \to \mathbb{R}$.
   - (i) If $m$ is an integer $\ge 0$ and $j$ is an integer with $0 \le j < b^m$, then $\operatorname{Av}_\infty f\bigl(\frac{j}{b^m}\bigr) = f(0)$.
   - (ii) If $x \in [0, 1)$ is rational, there are an integer $m \ge 0$ and a natural number $d$ with $T_b^{m+d}(x) = T_b^m(x)$. Hence $\operatorname{Av}_n f(x)$ converges and the limit is given by the formula in (1).
4. (One of two coins) Let $S = \{1, 2\}$ and let $\mu$ be the probability in (4) of the entry on ergodic and non-ergodic examples. That is, $\rho_1(1) = \frac{1}{3}$, $\rho_1(2) = \frac{2}{3}$, $\rho_2(1) = \frac{2}{3}$, $\rho_2(2) = \frac{1}{3}$, and $\mu$ is the average of the two Bernoulli probabilities. Let $T = \operatorname{shift}$ and $h = \operatorname{Av}_\infty \chi_{[1]}$. Then for $\mu$-almost every $x$ the proportion of $1$s among the first $n$ letters converges to $h(x)$, and $h(x)$ is $\frac{1}{3}$ or $\frac{2}{3}$. Moreover $\int h\,d\mu = \frac{1}{2}$, and there is no real number $c$ with $h(x) = c$ for $\mu$-almost every $x$.
:::

## 직관

시간 평균의 극한은 출발점이 앞으로 어디를 얼마나 자주 지나는지만으로 정해집니다. 궤도가 결국 한 바퀴를 되풀이하면 극한은 그 한 바퀴의 평균입니다. 처음에 지나온 길은 아무리 길어도 잊힙니다.

유리수만큼의 회전에서는 모든 점이 되풀이되고, 바퀴마다 평균이 다를 수 있으므로 극한은 상수가 아닐 수 있습니다. $b$배 사상에서는 유리수인 점들이 되풀이됩니다. 이런 점에서 구한 극한은 제각각이지만, 유리수 전체는 영집합이므로 "거의 모든 점"에 관한 정리와 어긋나지 않습니다. 몇 점에서 구한 값으로 거의 모든 점에서의 값을 짐작할 수 없다는 뜻이기도 합니다.

(4)는 다른 까닭으로 극한이 상수가 아닙니다. 치우친 동전 두 개 가운데 하나를 처음에 고르고 그 동전만 계속 던집니다. 기록이 길어지면 어느 동전인지 드러나고, 비율은 그 동전의 확률로 다가갑니다. 전체의 평균 $\tfrac{1}{2}$로 다가가는 기록은 확률 $0$만큼만 있습니다. [[birkhoff-ergodic-theorem|버코프의 에르고딕 정리]]가 말하는 극한이 적분 하나로 정해지지 않는 예입니다.

## 증명

:::idea
(1)에서는 처음 $n$개를 한 바퀴씩 묶는다. (4)에서는 처음 $8^k$개의 비율이 $\tfrac{1}{3}$에서도 $\tfrac{2}{3}$에서도 먼 열의 확률을 두 베르누이 확률로 따로 어림한다.
:::

:::hint
(4)에서 $\rho(1) = a$인 베르누이 확률에 대하여 처음 $n$글자 가운데 $1$의 비율에서 $a$를 뺀 것의 제곱을 적분한다.
:::

:::proof
**(1)** 단순함수의 버코프 정리의 (1)을 $m$번 쓰면 $x$ 대신 $T^m(x)$에서 보이면 되므로 $m = 0$, $T^d(x) = x$라 해도 된다. $s = \sum_{k=0}^{d-1} f(T^k(x))$라 하고 $K$를 $|f(T^k(x))|$($0 \le k < d$)의 최댓값이라 하자. $n = ad + r$, $0 \le r < d$로 나누면 처음 $n$개의 합은 $as$에 한 바퀴의 처음 $r$개의 합을 더한 것이다. $a - \frac{n}{d} = -\frac{r}{d}$이므로
$$
\begin{aligned}
&\Bigl| \operatorname{Av}_n f(x) - \frac{s}{d} \Bigr| \\
&\quad \le \frac{1}{n} \Bigl( rK + \frac{r}{d}\,|s| \Bigr) \le \frac{2dK}{n}
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다.

**(2)** [[measure-preserving-map-examples|보측변환의 예]]의 (1)의 (iii)에 의해 $R_{p/q}^k = R_{kp/q}$이고 $R_{p/q}^q = R_p$는 항등함수이다. (1)을 $m = 0$, $d = q$로 쓰면 $\operatorname{Av}_\infty f(x) = \frac{1}{q} \sum_{k=0}^{q-1} f(R_{kp/q}(x))$이다. $kp$를 $q$로 나눈 나머지를 $j_k$라 하면 $\frac{kp}{q} - \frac{j_k}{q} \in \mathbb{Z}$이므로 $R_{kp/q} = R_{j_k/q}$이다. $0 \le k \le l < q$이고 $j_k = j_l$이면 $q \mid (l - k)p$이고, $p$와 $q$가 서로소이므로 $q \mid l - k$이다([[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]). $0 \le l - k < q$이므로 $k = l$이다. 곧 $k$에 $j_k$를 대응시키는 것은 $\{0, \dots, q - 1\}$에서 자신으로의 단사이고 따라서 전단사이므로 합의 순서만 다르다.

**(3)** (i) $T_b^m = T_{b^m}$이므로(보측변환의 예의 (2)의 (iii)) $T_b^m\bigl(\frac{j}{b^m}\bigr) = j - \lfloor j \rfloor = 0$이고 $T_b(0) = 0$이다. (1)을 $d = 1$로 쓴다.

(ii) $x = \frac{i}{q}$이고 $q$가 자연수, $0 \le i < q$라 하자. $bi$를 $q$로 나눈 나머지를 $r$라 하면 $T_b\bigl(\frac{i}{q}\bigr) = \frac{r}{q}$이다. 따라서 $x, T_b(x), \dots, T_b^q(x)$는 원소가 $q$개인 집합 $\bigl\{\frac{0}{q}, \dots, \frac{q-1}{q}\bigr\}$에 들고, 이 $q + 1$개 가운데 같은 것이 있다([[pigeonhole-principle|비둘기집 원리]]의 (2)).

**(4)** $f = \chi_{[1]}$이라 하자. $\operatorname{Av}_n f(x)$는 처음 $n$글자 가운데 $1$의 비율이고, $\mu$-거의 모든 $x$에서 $h(x)$로 수렴하며 $\int h\,d\mu = \mu([1]) = \frac{1}{2}$이다(단순함수의 버코프 정리의 (3), (4)).

$\rho$가 $\rho_1$이나 $\rho_2$이고 $a = \rho(1)$, $\mu_\rho$가 $\rho$의 베르누이 확률이라 하자. $0 \le i < l$이면 $\mu_\rho$를 $\operatorname{shift}$가 보존하므로
$$
\begin{aligned}
&\mu_\rho(\{x : x_{i+1} = x_{l+1} = 1\}) \\
&\quad = \sum_{v} p_\rho(1v1) \\
&\quad = a^2 \sum_{v} p_\rho(v) = a^2
\end{aligned}
$$
이다. 여기서 $v$는 길이 $l - i - 1$인 낱말 전체에 걸치고, 둘째 등호는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3)의 (i), 마지막은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (2)의 (i)이다. $\operatorname{Av}_n f$의 제곱을 전개하면 같은 자리끼리의 항 $n$개에서 $a$, 다른 자리의 항 $n^2 - n$개에서 $a^2$이 나오고 $\int \operatorname{Av}_n f\,d\mu_\rho = a$이므로
$$
\begin{aligned}
&\int (\operatorname{Av}_n f - a)^2\,d\mu_\rho \\
&\quad = \frac{na + (n^2 - n)a^2}{n^2} - a^2 \\
&\quad = \frac{a(1 - a)}{n} = \frac{2}{9n}
\end{aligned}
$$
이다. 자연수 $k$에 대하여 $n = 8^k$으로 두고, $\bigl|\operatorname{Av}_n f - \frac{1}{3}\bigr| > (1/2)^k$이고 $\bigl|\operatorname{Av}_n f - \frac{2}{3}\bigr| > (1/2)^k$인 점의 집합을 $F_k$라 하자. $F_k \in \mathcal{C}_S$이고, 마르코프 부등식([[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (4))에 의해 두 $\rho$ 모두에서
$$
\mu_\rho(F_k) \le 4^k \cdot \frac{2}{9 \cdot 8^k} = \frac{2}{9} \Bigl(\frac{1}{2}\Bigr)^k
$$
이다. $A \in \mathcal{C}_S$에서 값이 $\frac{1}{2}(\mu_{\rho_1}(A) + \mu_{\rho_2}(A))$인 함수는 무한 열의 공간 위의 확률의 (2)의 (iii)에 의해 $\mu$이므로 $\mu(F_k)$도 같은 수 이하이다. 이 합은 유한하므로 $\mu$-거의 모든 $x$는 $F_k$들 가운데 유한 개에만 든다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (iii)). 이런 $x$에서 $\operatorname{Av}_n f(x)$가 $h(x)$로 수렴하면, 충분히 큰 모든 $k$에서 $\operatorname{Av}_{8^k} f(x)$와 $\frac{1}{3}$, $\frac{2}{3}$ 가운데 가까운 것과의 거리가 $(1/2)^k$ 이하이므로 $h(x)$는 $\frac{1}{3}$이거나 $\frac{2}{3}$이다.

$\mu$-거의 모든 $x$에서 $h(x) = c$이면 $c = \int h\,d\mu = \frac{1}{2}$이다. 그러면 거의 모든 $x$에서 $h(x)$가 $\frac{1}{2}$이면서 $\frac{1}{3}$이거나 $\frac{2}{3}$이어야 하는데, 그런 $x$는 없고 전체 $S^{\mathbb{N}}$은 영집합이 아니다(같은 항목의 (4)의 (ii)).
:::

## 예시와 반례

:::example[2배 사상에서 이진 숫자 1 의 비율]
[[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 확률 $\lambda$에서, $b = 2$이고 $f = \chi_{[1/2, 1)}$이면 $\int f\,d\lambda = \tfrac{1}{2}$입니다. $x = \tfrac{1}{3}$의 궤도는 $\tfrac{1}{3}, \tfrac{2}{3}$을 되풀이하므로 극한이 $\tfrac{1}{2}$입니다. $x = \tfrac{1}{7}$의 궤도는 $\tfrac{1}{7}, \tfrac{2}{7}, \tfrac{4}{7}$을 되풀이하므로 극한이 $\tfrac{1}{3}$이고, $x = \tfrac{3}{7}$의 궤도는 $\tfrac{3}{7}, \tfrac{6}{7}, \tfrac{5}{7}$을 되풀이하므로 $\tfrac{2}{3}$입니다. $x = \tfrac{5}{8}$은 $\tfrac{1}{4}, \tfrac{1}{2}$을 지나 $0$에 머무르므로 극한이 $0$입니다.
:::

:::example[삼분의 일 회전]
$T = R_{1/3}$이고 $f = \chi_{[0, 1/2)}$이라 합시다. 점 $0$의 궤도 $0, \tfrac{1}{3}, \tfrac{2}{3}$ 가운데 둘이 $[0, \tfrac{1}{2})$에 들므로 극한은 $\tfrac{2}{3}$입니다. 점 $\tfrac{1}{4}$의 궤도 $\tfrac{1}{4}, \tfrac{7}{12}, \tfrac{11}{12}$ 가운데는 하나뿐이므로 $\tfrac{1}{3}$입니다. $0 \le x < \tfrac{1}{3}$에서 극한은 $x < \tfrac{1}{6}$이면 $\tfrac{2}{3}$, 아니면 $\tfrac{1}{3}$입니다. 두 구간의 길이가 같으므로 평균은 $\tfrac{1}{2} = \int f\,d\lambda$로 맞습니다.
:::

:::counterexample[고정점 하나에서 값을 바꾸면 그 점에 이르는 모든 점의 극한이 바뀐다]
$b = 2$이고 $f(0) = 1$, $x \ne 0$이면 $f(x) = 0$이라 합시다. $f$는 거의 어디서나 $0$이므로 적분가능하고 적분은 $0$입니다([[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (2)의 (ii)). 그러나 (3)의 (i)에 의해 $\tfrac{j}{2^m}$ 꼴의 모든 점에서 $\operatorname{Av}_\infty f$의 값은 $1$입니다. 이런 점은 $[0, 1)$의 길이가 양수인 모든 구간에 있습니다. $\operatorname{Av}_\infty f$는 거의 어디서나 $0$이지만 모든 점에서 $0$인 것은 아닙니다.
:::

## 확인 질문

:::check[유리수만큼의 회전에서 극한이 거의 어디서나 상수인 함수 $f$만 있는가?]
$q \ge 1$이 무엇이든 그렇지 않습니다. [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (3)의 집합 $A$는 $R_{p/q}^{-1}(A) = A$이므로 $\operatorname{Av}_n \chi_A = \chi_A$입니다. 극한은 길이가 $\tfrac{1}{2}$인 $A$에서 $1$, 나머지에서 $0$입니다. [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)을 거꾸로 읽어도, 이 회전이 에르고딕이 아니므로, 방문 비율이 거의 모든 점에서 $\lambda(B)$로 수렴하지는 않는 $B \in \mathcal{I}$가 있어야 합니다.
:::

:::check[(4)에서 처음 $n$글자 가운데 $1$의 비율이 $\tfrac{1}{2}$로 수렴하는 열이 있는가?]
있습니다. $1$과 $2$가 번갈아 나오는 열이 그렇습니다. 그런 열 전체의 집합은 (4)에 의해 $\mu$-영집합입니다. $\tfrac{1}{2}$은 $h$의 적분이지만 $\mu$-거의 모든 $x$에서 $h(x)$의 값이 아닙니다.
:::
