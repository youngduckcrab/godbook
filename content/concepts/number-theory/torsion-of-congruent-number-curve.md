---
title: 합동수 곡선의 꼬임점
title_en: Torsion Points of the Congruent Number Curve
aliases: [합동수 곡선의 꼬임 부분군, torsion of the congruent number curve]
kind: theorem
field: number-theory
msc: ["11G05", "14H52"]
level: undergrad
summary: 타원곡선 y² = x³ − n²x 의 유리 꼬임점은 무한원점과 y좌표가 0 인 세 점, 모두 네 개뿐이다. n 에 제곱 인수가 없을 때 두 배인 점의 좌표가 정수라는 것과 짝수·홀수의 계산으로 증명하고, 좌표를 바꾸어 모든 자연수 n 으로 넓힌다. 따라서 n 이 합동수인 것은 위수가 무한한 유리수점이 있을 때이다.
requires: [even-and-odd, even-square-implies-even, odd-square-is-odd, divisibility, order-of-an-element, squarefree-number, exponent-of-a-prime-in-a-rational-number, congruent-number, points-of-an-elliptic-curve, group-law-on-elliptic-curve, points-of-order-two, change-of-coordinates-on-elliptic-curve, torsion-points-are-integral, congruent-number-curve, doubles-on-congruent-number-curve, finite-set, natural-numbers-are-infinite, subset-of-finite-set]
proof: full
sources:
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, Theorem 1 과 그 뒤의 문단, p.3; 2절 A Theorem of Fermat, Theorem 3 과 증명, p.4–6; 3절 Doubling points with Fermat's Algorithm, Theorem 1 을 다시 적은 문장과 증명, p.7–8"
    checked: original
    note: "출처 Theorem 1 은 A 가 합동수이고 (x₀, y₀) 이 y₀ ≠ 0 인 유리수점이면 위수가 무한하다는 것으로 (3)에 해당하며, A 에 제곱 인수가 없다는 조건이 없다. p.3 은 위수가 2 인 점이 (0, 0), (±A, 0) 뿐이라고 적고, p.7 은 Theorem 1 을 합동수 A 의 곡선에 이 셋 말고는 위수가 유한한 유리수점이 없다는 꼴로 다시 적는다. A 가 합동수일 때 (1), (2)의 꼬임점의 목록과 같은 진술이다. 출처는 페르마의 작도를 되풀이할 때 빗변에서 2 의 지수가 계속 줄어든다는 것을 보여 증명하고, 꼬임점의 좌표가 정수라는 정리를 쓰지 않는다. 이 항목은 그 정리와 두 배인 점의 세 제곱을 써서 다르게 증명한다. 출처는 코블리츠의 책이 디리클레 정리로, 차할의 글이 루츠–나겔 정리로 증명한다고 적는다."
  - ref: stein-elementary-number-theory
    loc: "6.5.1절 The Torsion Subgroup of E(Q), SAGE Example 6.5.3, p.141; 6.5.3절 The Congruent Number Problem, Example 6.5.12, p.144, Theorem 6.5.14 뒤의 문단, p.145; 6.6절 Exercises, 연습문제 6.11, p.147"
    checked: original
    note: "출처는 꼬임 부분군이 {O, (0, 0), (n, 0), (−n, 0)} 이라는 것을 증명 없이 적고, 그것에서 삼각형이 무한히 많다는 정리가 나온다고 설명한다. Example 6.5.12 와 연습문제 6.11 은 n = 1 인 곡선 y² = x³ − x 의 유리수점을 다루며, 예시 'n = 4 의 곡선'은 이 곡선을 옮긴 것이다. 연습문제 6.11 은 그 점들을 (0, ±1) 과 (0, 0) 으로 적는데, 이 곡선의 점은 (±1, 0) 과 (0, 0) 이다. Example 6.5.3 의 Sage 출력에는 n = 2 인 곡선 y² = x³ − 4x 의 꼬임 부분군이 (2, 2) 로 나온다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Proposition 6 뒤의 문단, p.6, Corollary 9, p.7; §6 Elliptic curves : results and conjectures, Theorem 18 앞의 문단, p.14"
    checked: original
    note: "출처는 방정식 αy² = x³ − x 에서 접선을 되풀이하여 긋는 과정이 끝나지 않음을 보일 수 있다고 하고 꼬임점을 다루는 §6 을 가리킨다. §6 은 그 곡선의 유리 꼬임점이 O 와 (−1, 0), (0, 0), (1, 0) 뿐이라고 증명 없이 적는다. Corollary 9 는 제곱 인수가 없는 α 가 합동수인 것과 이 방정식의 유리수해가 무한히 많은 것이 같다는 진술로, (4)의 (i)과 (v)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$이 자연수라 하자. 타원곡선 $(-n^2, 0)$과 $\operatorname{Pt}(n)$은 [[congruent-number-curve|합동수와 타원곡선]]의 것이다. $E_{-n^2,0}(\mathbb{Q})$와 $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈군은 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이고, 꼬임점과 $E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}}$는 [[torsion-points-are-integral|꼬임점의 좌표는 정수]]의 것이다. $n = a(n)\,b(n)^2$은 [[squarefree-number|제곱 인수가 없는 수]]의 (2)의 꼴이고, $a(n)$은 제곱 인수가 없는 수이다. 다음이 성립한다.

1. (제곱 인수가 없을 때) $n$이 제곱 인수가 없는 수이면
   $$
   \begin{aligned}
   &E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}} \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}
   \end{aligned}
   $$
   이다.
2. (제곱 인수 떼기) $m = a(n)$, $k = b(n)$이라 하자. $\mathbf{o}$에 $\mathbf{o}$를, 좌표를 갖는 점 $(x, y)$에 $(k^2x, k^3y)$를 대응시키는 것은 군의 동형사상
   $$
   \theta_k : E_{-m^2,0}(\mathbb{Q}) \to E_{-n^2,0}(\mathbb{Q})
   $$
   이다. $\theta_k$는 $\operatorname{Pt}(m)$을 $\operatorname{Pt}(n)$ 위로 보내고, 점의 위수가 유한한지는 $\theta_k$로 옮겨도 바뀌지 않는다. (1)의 등식은 제곱 인수가 있는 $n$에서도 성립한다.
3. (위수가 무한한 점) $P \in E_{-n^2,0}(\mathbb{Q})$의 [[order-of-an-element|위수]]가 무한한 것은 정확히 $P \in \operatorname{Pt}(n)$일 때이다. 곧 $P$가 $y$좌표가 $0$이 아닌 좌표를 갖는 점일 때이다.
4. (합동수의 판정) 다음 다섯은 서로 동치이다.
   - (i) $n$은 합동수이다.
   - (ii) $E_{-n^2,0}(\mathbb{Q})$에 $y$좌표가 $0$이 아닌 좌표를 갖는 점이 있다.
   - (iii) $E_{-n^2,0}(\mathbb{Q})$에 위수가 무한한 점이 있다.
   - (iv) $m = a(n)$일 때 $E_{-m^2,0}(\mathbb{Q})$에 위수가 무한한 점이 있다.
   - (v) $E_{-n^2,0}(\mathbb{Q})$는 [[finite-set|무한집합]]이다.

   따라서 $n$이 합동수가 아니면 $E_{-n^2,0}(\mathbb{Q})$의 원소는 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$의 네 개이다.
:::

:::english
Let $n$ be a natural number. The elliptic curve $(-n^2, 0)$ and the set $\operatorname{Pt}(n)$ are those of the entry on congruent numbers and elliptic curves. $E_{-n^2,0}(\mathbb{Q})$, $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve and the point at infinity, the additive group is as in the entry on the group law, and torsion points and $E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}}$ are as in the entry on the integrality of torsion points. The expression $n = a(n)\,b(n)^2$ is that of part (2) of the entry on squarefree numbers, and $a(n)$ is squarefree. The following hold.

1. (The squarefree case) If $n$ is squarefree, then
   $$
   \begin{aligned}
   &E_{-n^2,0}(\mathbb{Q})_{\mathrm{tor}} \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}.
   \end{aligned}
   $$
2. (Removing square factors) Let $m = a(n)$ and $k = b(n)$. Sending $\mathbf{o}$ to $\mathbf{o}$ and a point $(x, y)$ with coordinates to $(k^2x, k^3y)$ is an isomorphism of groups
   $$
   \theta_k : E_{-m^2,0}(\mathbb{Q}) \to E_{-n^2,0}(\mathbb{Q}).
   $$
   $\theta_k$ maps $\operatorname{Pt}(m)$ onto $\operatorname{Pt}(n)$, and whether a point has finite order is unchanged by $\theta_k$. The equality in (1) also holds for $n$ with square factors.
3. (Points of infinite order) $P \in E_{-n^2,0}(\mathbb{Q})$ has infinite order if and only if $P \in \operatorname{Pt}(n)$, that is, if and only if $P$ is a point with coordinates whose $y$-coordinate is nonzero.
4. (Criterion for congruent numbers) The following five conditions are equivalent.
   - (i) $n$ is a congruent number.
   - (ii) $E_{-n^2,0}(\mathbb{Q})$ has a point with coordinates whose $y$-coordinate is nonzero.
   - (iii) $E_{-n^2,0}(\mathbb{Q})$ has a point of infinite order.
   - (iv) For $m = a(n)$, $E_{-m^2,0}(\mathbb{Q})$ has a point of infinite order.
   - (v) $E_{-n^2,0}(\mathbb{Q})$ is an infinite set.

   Hence, if $n$ is not a congruent number, the elements of $E_{-n^2,0}(\mathbb{Q})$ are the four points $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$.
:::

## 직관

위수가 유한한 점은 몇 번 더하면 제자리로 돌아옵니다. 그런 점에서 출발하면 새 점을 유한 개밖에 얻지 못합니다. 이 정리는 합동수 곡선에서 그런 점이 어느 $n$에나 있는 네 점뿐이라고 말합니다. 직각삼각형에 대응하는 점은 아무리 더해도 돌아오지 않습니다.

까닭은 두 가지 성질이 부딪치는 데 있습니다. 하나는 꼬임점의 좌표가 정수라는 것입니다. 다른 하나는 두 배인 점의 $x$좌표 $x'$에 대해 $x' - n$, $x'$, $x' + n$이 모두 제곱이라는 것입니다. 둘을 합치면 간격이 $n$인 **정수**의 제곱 세 개가 나옵니다. 그런데 정수의 제곱은 짝수이면 $4$의 배수이고 홀수이면 $8$로 나눈 나머지가 $1$이라서, 세 제곱의 간격이 같으려면 그 간격이 $4$의 배수여야 합니다. $1, 25, 49$의 간격이 $24$인 것이 한 예입니다. $n$에 제곱 인수가 없으면 $4$의 배수일 수 없으므로 모순입니다.

제곱 인수가 없다는 조건은 증명을 이렇게 짧게 하려고 둔 것이고, 결론은 모든 $n$에서 같습니다. 좌표의 눈금을 바꾸면 $n$의 곡선은 $a(n)$의 곡선과 같은 군이 되기 때문입니다.

## 증명

:::idea
(1) $\operatorname{Pt}(n)$의 꼬임점 $P$가 있다고 하자. $2 \cdot P$도 꼬임점이므로 그 $x$좌표가 정수이고, $x'$과 $x' \pm n$은 정수의 제곱 $s^2$, $t^2$, $u^2$이다. $t$와 $u$의 짝홀이 같으므로 둘 다 짝수인 경우와 둘 다 홀수인 경우로 나누면 어느 쪽이든 $4 \mid n$이다. (2)는 좌표 바꾸기이고, (3)과 (4)는 (1), (2)에서 나온다.
:::

:::hint
$u^2 - t^2 = 2n$과 $u^2 + t^2 = 2s^2$을 함께 보세요. $t$와 $u$가 모두 홀수이면 $s$도 홀수여야 합니다.
:::

:::proof
**(1)** [[points-of-order-two|위수가 2인 점]]의 (3)에 의해 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$은 $2 \cdot P = \mathbf{o}$인 점이므로 꼬임점이다. 합동수와 타원곡선의 (2)에 의해 나머지 점은 $\operatorname{Pt}(n)$의 원소이다. 따라서 $\operatorname{Pt}(n)$에 꼬임점이 없음을 보이면 된다. $P \in \operatorname{Pt}(n)$이 꼬임점이라 하자.

**1단계: 정수의 제곱 세 개.** [[doubles-on-congruent-number-curve|합동수 곡선의 두 배인 점]]의 (1)에 의해 $2 \cdot P = (x', y')$은 좌표를 갖는 점이고
$$
\begin{gathered}
x' = s^2, \\
x' - n = t^2, \qquad x' + n = u^2
\end{gathered}
$$
인 유리수 $s$, $t$, $u$가 있다. 꼬임점 전체는 부분군이므로 $2 \cdot P$도 꼬임점이고, 꼬임점의 좌표는 정수의 (2)에 의해 $x'$은 정수이다. 따라서 $s^2$, $t^2$, $u^2$은 정수이고, [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (5)의 (ii)에 의해 $s$, $t$, $u$는 정수이다. 위의 세 등식에서
$$
\begin{gathered}
s^2 - t^2 = n, \\
u^2 - t^2 = 2n, \qquad u^2 + t^2 = 2s^2
\end{gathered}
$$
이다.

**2단계: $t$와 $u$의 짝홀은 같다.** $t$와 $u$ 가운데 하나가 짝수이고 다른 하나가 홀수이면, 짝수의 제곱은 짝수이고 [[odd-square-is-odd|홀수의 제곱은 홀수]]이므로 $u^2 - t^2$은 홀수이다. 이것은 $u^2 - t^2 = 2n$과 어긋난다([[even-and-odd|짝수와 홀수]]).

**3단계: 둘 다 짝수이면 $4 \mid n$이다.** $t = 2i$, $u = 2j$인 정수 $i$, $j$가 있다. $2s^2 = 4(i^2 + j^2)$이므로 $s^2 = 2(i^2 + j^2)$은 짝수이고, [[even-square-implies-even|제곱이 짝수이면 짝수이다]]에 의해 $s$는 짝수이다. $s = 2l$이면 $n = s^2 - t^2 = 4(l^2 - i^2)$이다.

**4단계: 둘 다 홀수이면 $4 \mid n$이다.** 먼저 홀수 $2i + 1$의 제곱은 $4i(i + 1) + 1$이고, $i$와 $i + 1$ 가운데 하나는 짝수이므로 어떤 정수 $h$에 대하여 $8h + 1$이다. 그래서 $t^2 = 8h_1 + 1$, $u^2 = 8h_2 + 1$인 정수 $h_1$, $h_2$가 있고
$$
\begin{aligned}
s^2 &= \frac{t^2 + u^2}{2} \\
&= 4(h_1 + h_2) + 1
\end{aligned}
$$
은 홀수이다. $s$가 짝수이면 $s^2$이 짝수이므로 $s$는 홀수이고, $s^2 = 8h_3 + 1$인 정수 $h_3$이 있다. 따라서 $n = s^2 - t^2 = 8(h_3 - h_1)$이고 $4 \mid n$이다.

어느 경우이든 $2^2 \mid n$이다([[divisibility|나누어떨어짐]]). 이것은 $n$이 제곱 인수가 없는 수라는 것과 어긋난다. 따라서 $\operatorname{Pt}(n)$에는 꼬임점이 없다.

**(2)** $n = mk^2$이므로 $-n^2 = k^4(-m^2)$이고 $0 = k^6 \cdot 0$이다. [[change-of-coordinates-on-elliptic-curve|타원곡선의 계수 바꾸기]]의 (2)를 $u = k$로 써서 $\theta_k$가 군의 동형사상임을 얻는다. 그 (3)에 의해 $Q$의 위수가 유한한 것은 정확히 $\theta_k(Q)$의 위수가 유한할 때이다. $k \ne 0$이므로 $k^3y \ne 0$인 것은 정확히 $y \ne 0$일 때이고, $\theta_k$는 전단사이므로 $\theta_k(\operatorname{Pt}(m)) = \operatorname{Pt}(n)$이다.

$m$은 제곱 인수가 없는 수이므로 (1)에 의해 $E_{-m^2,0}(\mathbb{Q})$의 꼬임점은 $\mathbf{o}$, $(0, 0)$, $(m, 0)$, $(-m, 0)$이다. $E_{-n^2,0}(\mathbb{Q})$의 꼬임점은 이들을 $\theta_k$로 옮긴 것이고, $k^2m = n$이므로 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$이다.

**(3)** (2)에 의해 위수가 유한한 원소는 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$이고, 합동수와 타원곡선의 (2)에 의해 이것은 $\operatorname{Pt}(n)$에 들지 않는 원소 전체이다. 따라서 위수가 무한한 원소 전체의 집합은 $\operatorname{Pt}(n)$이다.

**(4)** 합동수와 타원곡선의 (2)에 의해 (i)과 (ii)가 동치이고, (3)에 의해 (ii)와 (iii)이 동치이다. (2)의 $\theta_k$는 전단사이고 위수가 유한한지를 바꾸지 않으므로 (iii)과 (iv)가 동치이다.

(iii)이면 (v)이다. $P$의 위수가 무한하면 원소의 위수의 (4)에 의해, 자연수 $j$에 $j \cdot P$를 대응시키는 함수는 $\mathbb{N}$에서 $C = \{j \cdot P : j \in \mathbb{N}\}$로의 전단사이다. $C$가 유한집합이면 유한집합의 (F3), (F4)에 의해 $\mathbb{N}$도 유한집합이 되어 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 1과 어긋난다. $C \subseteq E_{-n^2,0}(\mathbb{Q})$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $E_{-n^2,0}(\mathbb{Q})$도 유한집합이 아니다.

(ii)가 아니면 (v)도 아니다. (ii)가 아니면 $\operatorname{Pt}(n) = \emptyset$이고, 합동수와 타원곡선의 (2)에 의해 $E_{-n^2,0}(\mathbb{Q})$의 원소는 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$뿐이다. $n \ne 0$이므로 이 넷은 서로 다르고, $E_{-n^2,0}(\mathbb{Q})$는 원소가 $4$개인 유한집합이다. 이것이 마지막 문장이기도 하다.
:::

## 예시와 반례

:::example[n = 6 의 점 (−3, 9)]
$(-3, 9)$는 좌표가 모두 정수이지만 (3)에 의해 위수가 무한합니다. 꼬임점의 좌표는 정수이지만, 좌표가 정수라고 꼬임점인 것은 아닙니다. 이 점은 두 배만 해 보아도 알 수 있습니다. $2 \cdot (-3, 9) = \left(\frac{25}{4}, -\frac{35}{8}\right)$의 좌표가 정수가 아닙니다.
:::

:::example[n = 4 의 곡선]
$4 = 1 \cdot 2^2$이므로 $a(4) = 1$, $b(4) = 2$이고, $\theta_2$는 $y^2 = x^3 - x$의 점 $(x, y)$를 $y^2 = x^3 - 16x$의 점 $(4x, 8y)$로 옮깁니다. $1$은 합동수가 아니므로 $E_{-1,0}(\mathbb{Q})$는 원소가 네 개이고, $E_{-16,0}(\mathbb{Q})$도 $\mathbf{o}$, $(0, 0)$, $(4, 0)$, $(-4, 0)$의 네 개입니다. $4$에 제곱 인수가 있어도 결론은 그대로입니다.
:::

:::counterexample[제곱 인수가 있을 때 증명이 멈추는 곳]
$n = 24$이면 1단계의 정수 $s$, $t$, $u$가 실제로 있을 수 있습니다. $(25, -35)$는 $25^3 - 576 \cdot 25 = 1225 = 35^2$이므로 $E_{-576,0}(\mathbb{Q})$의 점이고, $25 - 24 = 1^2$, $25 = 5^2$, $25 + 24 = 7^2$입니다. $24 = 6 \cdot 2^2$이고 이 점은 $\theta_2$로 $\left(\frac{25}{4}, -\frac{35}{8}\right)$을 옮긴 것이므로 두 배인 점입니다. 여기서는 $4 \mid 24$이므로 짝홀의 계산에서 모순이 나오지 않습니다. 그래도 이 점은 꼬임점이 아닙니다. 그것을 알려 주는 것이 (2)입니다.
:::

## 확인 질문

:::check[$E_{-n^2,0}(\mathbb{Q})$에 위수가 $4$인 점이나 $3$인 점이 있을 수 있나요?]
없습니다. (1)과 (2)에 의해 위수가 유한한 점은 넷뿐이고, $\mathbf{o}$의 위수는 $1$, 나머지 셋의 위수는 $2$입니다.
:::

:::check[(1)의 증명에서 $P$가 아니라 $2 \cdot P$의 $x$좌표를 본 까닭은 무엇인가요?]
$P$의 $x$좌표가 정수라는 것만으로는 $x - n$, $x$, $x + n$이 따로따로 제곱이라고 할 수 없습니다. 세 수의 곱이 제곱일 뿐입니다. $(-3, 9)$에서 세 수는 $-9$, $-3$, $3$입니다. 두 배인 점에서는 세 수가 각각 제곱이므로 짝홀을 따질 수 있습니다.
:::
