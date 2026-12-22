---
title: 하세 정리
title_en: Hasse's Theorem
aliases: [하세 부등식, 하세의 정리, 하세 구간, Hasse's theorem, Hasse bound, Hasse inequality]
kind: theorem
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체 위의 타원곡선의 점의 개수 N 은 q + 1 에서 2√q 보다 멀리 떨어지지 않는다. 정수만으로 쓰면 (N − q − 1)² 이 4q 이하이다. 매닌의 차수 d_n 이 n 의 이차식이고 0 이상이라는 것으로 증명한다.
requires: [order-of-a-finite-field, elliptic-curve, points-of-an-elliptic-curve, squares-in-a-finite-field, mathematical-induction, square-root-exists, point-count-by-quadratic-character, twisted-curve-over-rational-functions, degree-recurrence-of-manin, initial-degrees-of-manin]
sources:
  - ref: ruiz-duarte-top-hasse-weil
    loc: "1절 Theorem 1.1 (p.1)과 Manin's proof of the Hasse inequality for genus one, 식 (1) (p.2); 3절의 Proposition 3.2 (pp.5–6), Corollary 3.18 과 그 증명 (pp.14–16)"
    checked: original
    note: "Theorem 1.1 은 종수 g 인 곡선에 대한 부등식 |#C(F_q) − (q + 1)| ≤ 2g√q 이고 g = 1 이면 (3)이다. 이 글은 Theorem 1.1 을 증명 없이 옮겨 적는다. 식 (1)이 이 항목의 (1)에 해당한다. 출처는 이차식 d_n 이 0 이상이라는 것에서 곧바로 'the discriminant of this quadratic polynomial in n is non-positive' 라고 적는다. n 이 정수일 때만 0 이상임을 아는 데서 그 결론으로 가는 단계는 1절에 적혀 있지 않다. 종수 2 인 곡선의 Corollary 3.18 의 증명은 이 단계를 두 실근 사이에 정수가 없다는 것과 작은 경우의 나눔으로 다룬다. 이 항목은 n 의 값 하나와 q 가 홀수라는 것으로 다룬다. 같은 증명의 첫머리(p.15)는 Ψ_n 이 상수인 n 이 있으면 q = n² 이고 부등식의 등호가 성립한다고 적는데, (4)와 예시 'P_n 이 무한원점이 되는 경우' 는 그 타원곡선판에 해당한다. 출처는 그 사실을 Proposition 3.2 로 증명한다. 반례 '정수에서만 0 이상인 이차식'은 p.15 가 다루는, 두 실근 사이에 정수가 없는 경우의 예이다."
  - ref: dalawat-congruent-numbers
    loc: "THEOREM 22 (H. Hasse, 1933) (p.16)"
    checked: original
    note: "같은 부등식을 증명 없이 진술한다."
  - ref: stein-elementary-number-theory
    loc: "6.3.2 소절 Motivation for the Elliptic Curve Method (pp.132–133)"
    checked: original
    note: "소수 p 에 대하여 #E(Z/pZ) = p + 1 ± s 이고 s < 2√p 라고 적고 증명은 [Sil86, §V.1] 을 가리킨다. (4)의 q 가 소수인 경우에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 표수가 $2$도 $3$도 아니며 $q = |F|$라 하자. $(a, b)$는 $F$ 위의 [[elliptic-curve|타원곡선]]이고 $N = |E_{a,b}(F)|$는 [[points-of-an-elliptic-curve|무한원점]]을 포함한 점의 개수이다. $d_n$은 [[twisted-curve-over-rational-functions|유리함수체 위의 비튼 곡선]]의 (5)의 것이다.

1. (차수의 식) 모든 정수 $n$에서
   $$
   d_n = n^2 + (q + 1 - N)n + q
   $$
   이다.
2. (정수 꼴)
   $$
   (N - q - 1)^2 \le 4q
   $$
   이다.
3. (하세 부등식) 실수 $\sqrt{q}$는 [[square-root-exists|제곱근의 존재]]의 것이다.
   $$
   |N - (q + 1)| \le 2\sqrt{q}
   $$
   이다. 곧 $(\sqrt{q} - 1)^2 \le N \le (\sqrt{q} + 1)^2$이다.
4. (등호) $(N - q - 1)^2 = 4q$이면 $q = k^2$인 자연수 $k$가 있고 $N = (k - 1)^2$이거나 $N = (k + 1)^2$이다. 따라서 $q$가 정수의 제곱이 아니면, 특히 $q$가 소수이면 (2)와 (3)의 첫 부등식은 등호 없이 성립한다.
5. (점이 더 있다) $N \ge 2$이다. 곧 $E_{a,b}(F)$에는 무한원점이 아닌 점이 있다.
:::

:::english
Let $F$ be a finite field whose characteristic is neither $2$ nor $3$, let $q = |F|$, let $(a, b)$ be an elliptic curve over $F$, and let $N = |E_{a,b}(F)|$ be the number of points, including the point at infinity. Let $d_n$ be the degrees defined for the twisted curve over the field of rational functions.

1. (The formula for the degrees) For every integer $n$,
   $$
   d_n = n^2 + (q + 1 - N)n + q.
   $$
2. (Integral form)
   $$
   (N - q - 1)^2 \le 4q.
   $$
3. (The Hasse inequality)
   $$
   |N - (q + 1)| \le 2\sqrt{q}.
   $$
   Equivalently, $(\sqrt{q} - 1)^2 \le N \le (\sqrt{q} + 1)^2$.
4. (Equality) If $(N - q - 1)^2 = 4q$, then $q = k^2$ for a natural number $k$, and $N = (k - 1)^2$ or $N = (k + 1)^2$. Hence if $q$ is not the square of an integer, in particular if $q$ is prime, the inequality in (2) and the first inequality in (3) are strict.
5. (There are more points) $N \ge 2$; that is, $E_{a,b}(F)$ has a point other than the point at infinity.
:::

## 직관

$x$를 하나씩 넣어 보면 $x^3 + ax + b$는 대략 절반의 $x$에서 제곱일 것 같고, $0$이 아닌 제곱이면 점이 둘 나옵니다. 그러면 점은 $\mathbf{o}$를 더해 $q + 1$개쯤입니다. 하세 정리는 그 어림의 오차가 $2\sqrt{q}$를 넘지 않는다고 말합니다. [[point-count-by-quadratic-character|제곱 판정값으로 세는 점의 개수]]의 (3)이 주는 범위 $1$부터 $2q + 1$까지보다 훨씬 좁은 구간입니다.

증명은 점을 직접 세지 않습니다. 정수 $n$마다 차수라는 $0$ 이상인 정수 $d_n$이 있고, 그것이 $n$의 이차식이며, 이차식의 일차항의 계수에 $N$이 들어 있습니다. 이차식이 음수가 되지 않으려면 일차항의 계수가 너무 클 수 없습니다.

여기에는 조심할 곳이 있습니다. $d_n \ge 0$을 아는 것은 정수 $n$에서뿐입니다. 이차식이 두 이웃한 정수 사이에서만 음수가 되는 일은 실제로 있을 수 있으므로, 판별식이 $0$ 이하라는 결론에는 정수의 성질이 한 번 더 필요합니다. 증명에서는 $q$가 홀수라는 것이 그 일을 합니다.

## 증명

:::idea
차수의 점화식과 처음 두 값으로 (1)을 얻는다. $\alpha = q + 1 - N$이라 하면 $4d_n = (2n + \alpha)^2 + 4q - \alpha^2$이므로, $2n + \alpha$가 가장 작아지는 $n$을 넣는다.
:::

:::hint
$\alpha$가 짝수이면 $2n + \alpha = 0$인 $n$이 있다. 홀수이면 $2n + \alpha = 1$까지 만들 수 있다. 그때 남는 경우는 $\alpha^2 = 4q + 1$ 하나이다.
:::

:::proof
$\alpha = q + 1 - N$이라 하자. $\alpha$는 정수이다.

**1의 증명.** 정수 $n$에 대하여 $e_n = n^2 + \alpha n + q$라 하면
$$
\begin{aligned}
e_{n-1} + e_{n+1} &= 2n^2 + 2 + 2\alpha n + 2q \\
&= 2e_n + 2
\end{aligned}
$$
이고 $e_0 = q$, $e_{-1} = 1 - \alpha + q = N$이다. [[initial-degrees-of-manin|점의 개수와 처음 두 차수]]의 (1), (4)에 의해 $d_0 = e_0$, $d_{-1} = e_{-1}$이고, [[degree-recurrence-of-manin|매닌의 차수 등식]]의 (3)에 의해 $d_{n+1} = 2d_n + 2 - d_{n-1}$, $d_{n-1} = 2d_n + 2 - d_{n+1}$이다. 따라서 $d_{n-1} = e_{n-1}$, $d_n = e_n$이면 $d_{n+1} = e_{n+1}$이고, $d_n = e_n$, $d_{n+1} = e_{n+1}$이면 $d_{n-1} = e_{n-1}$이다. $n = -1, 0$에서 시작해 두 방향으로 [[mathematical-induction|귀납]]하면 모든 정수 $n$에서 $d_n = e_n$이다.

**2의 증명.** (1)에 의해 모든 정수 $n$에서
$$
4d_n = (2n + \alpha)^2 + 4q - \alpha^2
$$
이고, $d_n$은 $0$ 이상이다.

*경우 1. $\alpha$가 짝수이다.* $\alpha = 2k$라 하고 $n = -k$를 넣으면 $0 \le 4d_{-k} = 4q - \alpha^2$이다.

*경우 2. $\alpha$가 홀수이다.* $\alpha = 2k + 1$이라 하고 $n = -k$를 넣으면 $0 \le 4d_{-k} = 1 + 4q - \alpha^2$이므로 $\alpha^2 \le 4q + 1$이다. $\alpha^2 = 4q + 1$이라 하면 $4k^2 + 4k + 1 = 4q + 1$, 곧 $q = k(k + 1)$이다. 이웃한 두 정수의 곱은 짝수인데 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $q$는 홀수이므로 어긋난다. 따라서 $\alpha^2 \le 4q$이다.

$(N - q - 1)^2 = \alpha^2$이므로 (2)를 얻는다.

**3의 증명.** $|\alpha|^2 = \alpha^2 \le 4q = (2\sqrt{q})^2$이고 $|\alpha|$와 $2\sqrt{q}$는 $0$ 이상이므로 $|\alpha| \le 2\sqrt{q}$이다. $|N - (q + 1)| = |\alpha|$이고 $q + 1 \mp 2\sqrt{q} = (\sqrt{q} \mp 1)^2$이다.

**4의 증명.** $\alpha^2 = 4q$이면 $\alpha^2$이 짝수이므로 $\alpha$도 짝수이다. $k = |\alpha|/2$라 하면 $k$는 $0$ 이상인 정수이고 $k^2 = q$이다. $q > 0$이므로 $k$는 자연수이다. $\alpha = \pm 2k$이므로 $N = k^2 + 1 - \alpha$는 $k^2 + 1 - 2k = (k - 1)^2$이거나 $k^2 + 1 + 2k = (k + 1)^2$이다. 소수는 정수의 제곱이 아니다($k^2$이 소수이면 $k > 1$이고 $k$는 $1$도 $k^2$도 아닌 양의 약수이다). (3)의 첫 부등식의 등호는 양변을 제곱하면 (2)의 등호이다.

**5의 증명.** 표수가 $2$도 $3$도 아니고 $q$는 표수의 거듭제곱이므로(유한체의 원소 개수의 (3)) $q \ge 5$이다. $q > 4$에서 $\sqrt{q} > 2$이므로 (3)에 의해 $N \ge (\sqrt{q} - 1)^2 > 1$이다.
:::

## 예시와 반례

:::example[작은 q 에서의 범위]
$q = 5$이면 $4q = 20$이고 제곱이 $20$ 이하인 정수의 절댓값은 $4$ 이하이므로 $2 \le N \le 10$입니다. 같은 방법으로 $q = 7$이면 $3 \le N \le 13$, $q = 13$이면 $7 \le N \le 21$입니다. $q = 25$이면 $4q = 100$이므로 $16 \le N \le 36$이고 양 끝은 $(5 - 1)^2$과 $(5 + 1)^2$입니다.
:::

:::example[P_n 이 무한원점이 되는 경우]
$q = 25$이고 $N = 36$이면 $\alpha = -10$이고 $d_n = n^2 - 10n + 25 = (n - 5)^2$입니다. $d_5 = 0$이므로 매닌의 차수 등식의 (2)에 의해 $P_5 = \mathbf{o}$입니다. $\mathbf{o}$에도 차수 $0$을 주었기 때문에 이 경우를 따로 다룰 필요가 없습니다.
:::

:::counterexample[정수에서만 0 이상인 이차식]
$n^2 + 5n + 6 = (n + 2)(n + 3)$은 모든 정수 $n$에서 $0$ 이상입니다. 그런데 $5^2 = 25 > 24 = 4 \cdot 6$이고, $n$ 자리에 $-\frac{5}{2}$를 넣으면 $-\frac{1}{4}$입니다. 그러므로 "정수에서 $0$ 이상인 이차식"이라는 것만으로는 (2)가 나오지 않습니다. 여기서 상수항 $6$은 짝수이고, 증명의 경우 2가 막는 것이 이런 식입니다.
:::

## 확인 질문

:::check[원소가 $101$개인 체 위의 타원곡선이 점을 $125$개 가질 수 있는가?]
없습니다. $125 - 102 = 23$이고 $23^2 = 529 > 404 = 4 \cdot 101$입니다. $20^2 = 400 \le 404 < 441 = 21^2$이므로 점의 개수는 $82$ 이상 $122$ 이하입니다.
:::

:::check[증명의 경우 2에서 $q$가 홀수라는 것 대신 점의 열을 써서 $\alpha^2 = 4q + 1$을 막을 수 있는가?]
있습니다. $\alpha^2 = 4q + 1$이면 $n = -k$와 $n = -k - 1$에서 모두 $4d_n = 1 + 4q - \alpha^2 = 0$입니다. 그러면 매닌의 차수 등식의 (2)에 의해 $P_{-k} = P_{-k-1} = \mathbf{o}$인데, 이웃한 두 점은 $Q_0 \ne \mathbf{o}$만큼 다르므로 어긋납니다.
:::
