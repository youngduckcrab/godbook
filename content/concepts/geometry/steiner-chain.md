---
title: 두 원 사이에서 차례로 접하는 원
title_en: Steiner Chains of Circles
aliases: [슈타이너 고리, 슈타이너의 정리, 두 원 사이에 끼인 원, 중심이 같은 두 원으로 옮기는 반전, Steiner chain, Steiner porism, inversion to concentric circles]
kind: theorem
field: geometry
msc: ["51M04", "51B10"]
level: undergrad
summary: "한 원이 다른 원의 안쪽에 있을 때, 알맞은 반전으로 두 원의 중심을 같게 만들 수 있다. 두 원 사이에 원을 끼워 차례로 접하게 놓을 때 마지막 원이 처음 원에 접하는지는 첫 원의 자리와 상관없음을 증명하고, 그 조건을 두 원의 반지름과 중심 사이의 거리로 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, polar-form, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, greatest-common-divisor, coprime-divides-product, mathematical-induction, lines-and-circles-through-points, segments-and-rays-in-the-plane, angle-in-the-plane, rotations-and-translations-of-the-plane, isometries-of-the-plane, line-and-circle, two-circles, power-of-a-point, inversion-in-a-circle, inversion-of-lines-and-circles, orthogonal-circles, circle-of-apollonius]
proof: full
sources:
  - ref: schwartz-tabachnikov-steiner
    loc: "1 Introduction, 슈타이너 고리를 설명하는 문단들과 Figure 2, p.3; Theorem 1, p.4"
    checked: original
    note: "안쪽 원과 바깥쪽 원 사이에 원을 끼워 'tangent to each other in a cyclic pattern' 으로 놓은 것을 'Steiner chain' 이라 부른다. 고리가 k 걸음 뒤에 닫히면 처음 원을 어떻게 잡아도 그렇다는 것을 진술하고, 두 원의 중심을 같게 만드는 반전이 있어 회전 대칭에서 따라 나온다고 설명한다. 그런 반전이 있다는 것은 다른 책을 가리킨다. (5)와 증명의 길이 같다. k 걸음 사이에 여러 바퀴를 돌 수도 있다고 적는데, (5)의 w 와 예시 '두 바퀴를 돌아 닫히는 고리'가 그런 경우이다. p.4 의 Theorem 1 은 두 원을 그대로 두고 길이 k 의 고리를 바꾸어도 k 개의 원의 곡률의 m 제곱의 합이 m = 1, …, k − 1 에서 일정하다는 정리이다. 확인 질문 '치우친 두 원의 예에서 다른 끼인 원에서 시작하면 여섯 원의 크기도 같은가?'에서 원의 크기가 바뀌는 동안에도 곡률의 합은 그대로라는 말이 된다."
  - ref: hungerbuhler-kusejko-steiner
    loc: "Introduction, Theorem 0.1, p.1, 유클리드 평면의 조건을 적은 문단, p.2; 4 Steiner chains in M(pᵐ), Lemma 4.1, Theorem 4.2, p.10–11, Lemma 4.3, p.11–12; 5 Generalization, 5.1, Theorem 5.1, p.15, 5.2, Theorem 5.2, p.16; 6 Comparison to the Euclidean plane, Table 1, 식 (20), (21), p.18"
    checked: original
    note: "Theorem 0.1 은 서로 다른 원들의 열로 진술하고 증명은 적지 않는다. 만나지 않는 두 원을 가정하므로 서로 바깥쪽에 있는 두 원도 들어간다. p.2 는 중심이 같고 반지름이 1 과 R 인 두 원에서, 작은 원을 w 번 도는 길이 k 의 고리가 있을 조건을 R = (1 + sin φ)/(1 − sin φ), φ = wπ/k 로 적는다. (5)의 (iii)에서 중심이 같은 경우이다. p.18 의 Table 1 은 w = 1 일 때 k = 3, 4, 5, 6, 8 의 R 을 적으며, k = 6 의 값 3 이 예 '반지름이 1 과 3 이고 중심이 같은 두 원', k = 3 과 4 의 값이 확인 질문 '원 세 개나 네 개로 닫히려면 중심이 같은 두 원의 반지름의 비가 얼마여야 하는가?'에 있다. 4절과 5절은 유한체 위의 뫼비우스 평면에서 같은 정리를 증명한다. 중심이 같은 두 원에서는 접하는 두 원을 단위원의 원소 P 를 되풀이해 곱해 옮겨 고리를 만들고(Theorem 4.2), 일반의 경우는 만나지 않는 두 원을 중심이 같은 두 원으로 옮기며(Theorem 5.2), 그때 바뀌지 않는 수를 쓴다(Theorem 5.1). (2)의 회전, (3)의 반전과 수 s 에 견줄 수 있다. 식 (21)이 P 의 실수부라 부르는 (−μ² + 6μ − 1)/(1 + μ)² 은 μ 를 반지름의 비로 읽으면 (2)의 cos φ = 1 − 2s² 과 같은 식이다."
  - ref: baralic-steiner-pappus
    loc: "1 Introduction, p.1; 2 Pappus and Steiner chains, Definition 2.1, p.2; 4 Nonexistence of two orthogonal Steiner chains and orthogonal Steiner and Pappus chains, Lemma 4.1, p.10"
    checked: original
    note: "만나지 않는 두 원에 모두 접하면서 차례로 접하는 원들의 열을 'Steiner chain' 으로 정의한다. 이 정의에서는 열이 닫힐 것을 요구하지 않는다. p.1 은 닫히는 고리가 하나 있으면 두 원에 접하는 어떤 원도 그런 고리에 든다는 정리를 슈타이너의 것으로 적는다. Lemma 4.1 은 한 원이 다른 원의 안쪽에 있을 때 두 원에 모두 수직인 두 원이 두 점에서 만난다는 것이다. 증명은 두 원을 중심이 같은 두 원으로 옮기는 반전을 쓰고, 수직인 원이 반전의 중심과, 옮긴 두 원의 중심에 대응하는 점을 지난다고 적는다. (3)의 P′ 과 P 가 그런 두 점이다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, D Perpendicular circles, 10.22, 10.23 Exercise, p.81; Hints, p.185"
    checked: original
    note: "10.22 의 힌트는 한 점을 두 원에 대하여 저마다 반전한 점을 쓴다. 10.23 은 만나지 않는 세 원에 모두 수직인 원이나 직선을 그리라는 문제이고, 힌트는 두 원에 모두 수직인 원은 다 정해진 한 점을 지난다고 적는다. (3)의 두 점 P, P′ 이 그런 점이다."
  - ref: kurnosenko-apollonius
    loc: "식 (6)과 그 뒤의 문장, p.3–4; Appendix, p.12"
    checked: original
    note: "방향을 준 두 원에 반전으로 바뀌지 않는 수 Q 를 붙이고, 만나지 않는 두 원에서는 |1 − 2Q| 가 콕세터의 'inversive distance' 의 쌍곡코사인이라고 적는다. 식 (6)의 앞의 것을 r₁, r₂, δ 로 적어 셈하면, 두 원의 곡률이 모두 양수일 때 이 항목의 s² 은 Q/(Q − 1) 이다. p.12 는 만나지 않는 두 원을 중심이 같은 두 원으로 반전하고 그 곡률 a₁, a₂ 로 Q = −(a₁ − a₂)²/(4a₁a₂) 를 얻는다. (3)의 (ii)에서 s 가 옮긴 두 원의 반지름으로 정해지는 것과 같은 짜임이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 원의 안쪽과 바깥쪽은 [[line-and-circle|직선과 원, 접선]], 두 원이 접한다, 바깥에서 접한다, 안에서 접한다는 말은 [[two-circles|두 원의 위치 관계]], 회전 $\operatorname{turn}_{P,\theta}$는 [[rotations-and-translations-of-the-plane|회전과 평행이동]], $\operatorname{Inv}_{M,R}$과 반전점은 [[inversion-in-a-circle|원에 대한 반전]], 반전한 도형은 [[inversion-of-lines-and-circles|반전과 직선, 원]]의 (5)의 것이다. $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이다.

$j = 1, 2$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이고, $\delta = |M_1 - M_2|$이다. $\delta < r_2 - r_1$이라고 가정한다. 이것은 $\Gamma_1$의 모든 점이 $\Gamma_2$의 안쪽에 있다는 말이다(두 원의 위치 관계의 (6)).

**끼인 원.** 중심이 $Z$이고 반지름이 $r$인 원이
$$
\begin{gathered}
|Z - M_1| = r + r_1, \\
|Z - M_2| = r_2 - r
\end{gathered}
$$
를 만족하면 이 원이 $\Gamma_1$과 $\Gamma_2$ **사이에 끼였다**고 한다.

**슈타이너 고리.** $n$이 $3$ 이상인 정수이고 $\Delta_1, \dots, \Delta_n$이 $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 서로 다른 $n$개의 원이라 하자. $1 \le j < n$인 모든 정수 $j$에서 $\Delta_j$와 $\Delta_{j+1}$이 접하고 $\Delta_n$과 $\Delta_1$도 접하면, 이 열을 $\Gamma_1$과 $\Gamma_2$ 사이의 원 $n$개로 된 **슈타이너 고리**(Steiner chain)라 한다.

**두 수 $s$와 $\varphi$.** 가정에서 $0 < (r_2 - r_1)^2 - \delta^2 < (r_1 + r_2)^2 - \delta^2$이므로
$$
s = \sqrt{\frac{(r_2 - r_1)^2 - \delta^2}{(r_1 + r_2)^2 - \delta^2}}
$$
로 두면 $0 < s < 1$이다. $0 < \varphi < \pi$이고 $\cos\varphi = 1 - 2s^2$인 실수 $\varphi$는 정확히 하나 있고, 이때 $\sin\frac{\varphi}{2} = s$이다.

다음이 성립한다.

1. (**끼인 원과 접하는 원**) 원 $\Gamma$가 $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 것은 정확히 $\Gamma$가 $\Gamma_1$에 바깥에서 접하고 $\Gamma_2$에 안에서 접할 때이다. 이때 $\Gamma$의 반지름은 $r_2$보다 작다.
2. (**중심이 같은 두 원**) $M_1 = M_2 = C$라 하자. 이때 $s = \dfrac{r_2 - r_1}{r_2 + r_1}$이다. 두 원 사이에 끼인 원은 바로 중심이 $C$에서 $\frac{1}{2}(r_1 + r_2)$만큼 떨어져 있고 반지름이 $\frac{1}{2}(r_2 - r_1)$인 원이다. $\Delta$가 끼인 원이면, $\Delta$에 접하는 끼인 원은 정확히 두 개
   $$
   \operatorname{turn}_{C,\varphi}(\Delta), \quad \operatorname{turn}_{C,-\varphi}(\Delta)
   $$
   이다.
3. (**중심을 같게 만드는 반전**) $M_1 \ne M_2$라 하고
   $$
   \begin{gathered}
   u = \frac{M_2 - M_1}{\delta}, \\
   a = \frac{\delta^2 + r_1^2 - r_2^2}{2\delta}, \\
   P = M_1 + \bigl(a + \sqrt{a^2 - r_1^2}\bigr)u, \\
   P' = M_1 + \bigl(a - \sqrt{a^2 - r_1^2}\bigr)u
   \end{gathered}
   $$
   로 두자. $a < -r_1$이므로 제곱근은 양수이다.
   - (i) $P$는 두 원 모두의 안쪽에, $P'$은 두 원 모두의 바깥쪽에 있고, $j = 1, 2$에서 $P' = \operatorname{Inv}_{M_j,r_j}(P)$이다.
   - (ii) $R > 0$이고 $\Gamma_1^{*}$, $\Gamma_2^{*}$이 $\operatorname{Inv}_{P',R}$로 $\Gamma_1$, $\Gamma_2$를 반전한 도형이라 하자. 둘은 중심이 모두 $\operatorname{Inv}_{P',R}(P)$인 원이고, 그 반지름을 $\rho_1$, $\rho_2$라 하면 $\rho_1 < \rho_2$이며 $\dfrac{\rho_2 - \rho_1}{\rho_2 + \rho_1} = s$이다.
   - (iii) $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 원 $\Gamma$는 $P'$을 지나지 않는다. $\Gamma$에 그것을 반전한 도형 $\Gamma^{*}$을 대응시키면, $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 원 전체에서 $\Gamma_1^{*}$과 $\Gamma_2^{*}$ 사이에 끼인 원 전체로 가는 [[injective-surjective-bijective|전단사]]가 된다. 끼인 두 원이 접하는 것은 정확히 그 둘을 반전한 두 원이 접할 때이다.
4. (**이웃은 둘**) $\Gamma_1$의 점 $T$마다 $T$에서 $\Gamma_1$에 접하는 끼인 원이 정확히 하나 있다. $\Delta$가 끼인 원이면 $\Delta$에 접하는 끼인 원은 정확히 두 개이다. 접하는 두 끼인 원은 언제나 바깥에서 접한다.
5. (**슈타이너의 정리**) $n$이 $3$ 이상인 정수일 때 다음 세 말은 서로 동치이다.
   - (i) $\Gamma_1$과 $\Gamma_2$ 사이의 원 $n$개로 된 슈타이너 고리가 있다.
   - (ii) $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 어떤 원 $\Delta$를 잡아도 $\Delta_1 = \Delta$이고 원 $n$개로 된 슈타이너 고리가 있다.
   - (iii) $1 \le w < \frac{n}{2}$이고 $\gcd(w, n) = 1$이며 $\sin\frac{\pi w}{n} = s$인 정수 $w$가 있다.

   이때 $n$과 $w$는 $\Gamma_1$과 $\Gamma_2$로 정해지고 $n\varphi = 2\pi w$이다. $\Delta_1 = \Delta$인 슈타이너 고리는 정확히 두 개이며, 하나는 $\Delta_1, \Delta_2, \dots, \Delta_n$, 다른 하나는 $\Delta_1, \Delta_n, \dots, \Delta_2$이다.
:::

:::english
For $j = 1, 2$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$, put $\delta = |M_1 - M_2|$, and assume $\delta < r_2 - r_1$, that is, that every point of $\Gamma_1$ is inside $\Gamma_2$. A circle with centre $Z$ and radius $r$ is said to be **between** $\Gamma_1$ and $\Gamma_2$ if $|Z - M_1| = r + r_1$ and $|Z - M_2| = r_2 - r$. For an integer $n \ge 3$, a **Steiner chain** of $n$ circles is a sequence of $n$ distinct circles $\Delta_1, \dots, \Delta_n$ between $\Gamma_1$ and $\Gamma_2$ such that $\Delta_j$ and $\Delta_{j+1}$ are tangent for $1 \le j < n$, and $\Delta_n$ and $\Delta_1$ are tangent. Let
$$
s = \sqrt{\frac{(r_2 - r_1)^2 - \delta^2}{(r_1 + r_2)^2 - \delta^2}}.
$$
Then $0 < s < 1$, and there is exactly one real number $\varphi$ with $0 < \varphi < \pi$ and $\cos\varphi = 1 - 2s^2$; moreover $\sin\frac{\varphi}{2} = s$.

1. A circle is between $\Gamma_1$ and $\Gamma_2$ exactly when it is externally tangent to $\Gamma_1$ and internally tangent to $\Gamma_2$. Its radius is then less than $r_2$.
2. If $M_1 = M_2 = C$, then $s = \frac{r_2 - r_1}{r_2 + r_1}$, and the circles between the two are exactly the circles of radius $\frac{1}{2}(r_2 - r_1)$ whose centre is at distance $\frac{1}{2}(r_1 + r_2)$ from $C$. If $\Delta$ is one of them, exactly two of them are tangent to $\Delta$, namely $\operatorname{turn}_{C,\varphi}(\Delta)$ and $\operatorname{turn}_{C,-\varphi}(\Delta)$.
3. Let $M_1 \ne M_2$, $u = (M_2 - M_1)/\delta$, $a = (\delta^2 + r_1^2 - r_2^2)/(2\delta)$, $P = M_1 + (a + \sqrt{a^2 - r_1^2})u$ and $P' = M_1 + (a - \sqrt{a^2 - r_1^2})u$; here $a < -r_1$. (i) $P$ is inside both circles, $P'$ is outside both, and $P'$ is the inverse point of $P$ with respect to each of them. (ii) For $R > 0$, the inversion $\operatorname{Inv}_{P',R}$ turns $\Gamma_1$, $\Gamma_2$ into circles $\Gamma_1^{*}$, $\Gamma_2^{*}$ with common centre $\operatorname{Inv}_{P',R}(P)$ and radii $\rho_1 < \rho_2$ satisfying $\frac{\rho_2 - \rho_1}{\rho_2 + \rho_1} = s$. (iii) A circle between $\Gamma_1$ and $\Gamma_2$ does not pass through $P'$. Inversion gives a bijection from the circles between $\Gamma_1$ and $\Gamma_2$ to the circles between $\Gamma_1^{*}$ and $\Gamma_2^{*}$, and two circles are tangent exactly when their images are.
4. For each point $T$ of $\Gamma_1$ exactly one circle between $\Gamma_1$ and $\Gamma_2$ is tangent to $\Gamma_1$ at $T$. If $\Delta$ is between them, exactly two circles between them are tangent to $\Delta$. Two tangent circles between $\Gamma_1$ and $\Gamma_2$ are always externally tangent.
5. (**Steiner's theorem**) For an integer $n \ge 3$ the following are equivalent. (i) There is a Steiner chain of $n$ circles between $\Gamma_1$ and $\Gamma_2$. (ii) For every circle $\Delta$ between $\Gamma_1$ and $\Gamma_2$ there is a Steiner chain of $n$ circles with $\Delta_1 = \Delta$. (iii) There is an integer $w$ with $1 \le w < \frac{n}{2}$, $\gcd(w, n) = 1$ and $\sin\frac{\pi w}{n} = s$. In this case $n$ and $w$ are determined by $\Gamma_1$ and $\Gamma_2$, and $n\varphi = 2\pi w$. There are exactly two Steiner chains with $\Delta_1 = \Delta$; one is $\Delta_1, \Delta_2, \dots, \Delta_n$ and the other is $\Delta_1, \Delta_n, \dots, \Delta_2$.
:::

## 직관

동전 하나를 책상에 놓고 같은 동전을 둘레에 붙여 놓으면 꼭 여섯 개가 들어갑니다. 여섯 동전을 밖에서 감싸는 큰 원까지 그리면, 중심이 같은 두 원 사이에 원 여섯 개가 끼여 차례로 접한 모양이 됩니다. 이때 첫 동전을 어디에 놓든 여섯 개로 딱 맞습니다. 전체를 돌리면 되기 때문입니다.

안쪽 원을 한쪽으로 치우쳐 놓으면 사정이 달라 보입니다. 끼인 원의 크기가 자리마다 다르고, 전체를 돌릴 수도 없습니다. 그런데도 한 번 닫히면 어디서 시작해도 같은 개수로 닫힙니다. 치우친 두 원을 중심이 같은 두 원으로 바꾸는 반전이 있고, 반전은 접하는 원을 접하는 원으로 옮기기 때문입니다. 치우친 그림에서 일어나는 일은 중심이 같은 그림에서 돌리기를 한 뒤 되돌린 것일 뿐입니다.

그런 반전의 중심은 어떻게 찾을까요? [[circle-of-apollonius|거리의 비가 일정한 점]]의 (6)을 떠올리면 됩니다. 두 점에서의 거리의 비가 일정한 원들은 그 두 점 가운데 하나를 중심으로 반전하면 중심이 모두 같아집니다. 그러니 두 원 모두에서 서로 반전점이 되는 두 점을 찾으면 됩니다. 두 중심을 지나는 직선 위에서 찾으면 이차방정식 하나가 됩니다.

중심이 같을 때는 이웃한 원으로 가는 것이 각 $\varphi$만큼 도는 일입니다. $n$번 돌아 제자리에 왔다면 $n\varphi$는 $2\pi$의 정수배 $2\pi w$입니다. $w$는 고리가 안쪽 원의 둘레를 도는 횟수를 뜻합니다. $w = 1$이면 한 바퀴 만에 닫히고, $w = 2$이면 한 바퀴를 돈 원들이 앞의 원과 겹쳐 놓이면서 두 바퀴 만에 닫힙니다.

:::figure{name="steiner-chain" alt="왼쪽에는 중심이 다른 두 원 사이에 크기가 제각각인 원 여섯 개가 끼어 이웃끼리 접해 있다. 오른쪽에는 이것을 반전한, 중심이 같은 두 원 사이에 크기가 같은 원 여섯 개가 끼어 있다. 첫 원은 주황색이다."}
주황 원을 어디로 옮겨도 고리가 닫히는 것을 볼 수 있습니다. 원의 수 $n$과 중심 사이의 거리 $\delta$도 바꿀 수 있는데, 한 바퀴 만에 꼭 닫히도록 $\Gamma_1$의 반지름을 그때마다 계산해 맞춥니다($\Gamma_2$의 반지름은 $10$). 오른쪽은 두 원을 중심이 같게 반전한 것이고 배율은 다릅니다.
:::

## 증명

:::idea
중심이 같은 두 원에서는 끼인 원의 크기가 모두 같고, 두 중심 사이의 거리를 셈하면 접하는 원이 $\pm\varphi$만큼 돌린 두 원뿐임을 안다. 중심이 다르면 두 원에 공통인 반전점의 쌍을 찾아 중심을 같게 만든다. 끼였다는 것과 접한다는 것은 반전 불변량으로 옮긴다.
:::

:::hint[(3)의 (ii)]
$\Gamma_j$는 $P$, $P'$에서의 거리의 비가 $|P - M_j|/r_j$인 점 전체이다.
:::

:::hint[(5)]
고리에서 $\Delta_{j-1}$과 $\Delta_{j+1}$은 서로 다르고 둘 다 $\Delta_j$에 접한다. 그러므로 하나가 $\varphi$만큼 돌린 것이면 다른 하나는 $-\varphi$만큼 돌린 것이다.
:::

:::proof
아래에서 "두 원 (1)" 등은 [[two-circles|두 원의 위치 관계]], "반전 (1)" 등은 [[inversion-in-a-circle|원에 대한 반전]], "도형 (4)" 등은 [[inversion-of-lines-and-circles|반전과 직선, 원]], "불변량 (5)" 등은 [[orthogonal-circles|수직인 원과 반전이 지키는 각]], "각 (1)" 등은 [[angle-in-the-plane|평면의 각]]의 번호이다. $\operatorname{pw}$는 [[power-of-a-point|점의 원에 대한 방멱]], $\operatorname{iv}$는 수직인 원과 반전이 지키는 각의 반전 불변량이다.

**$\varphi$에 관한 말의 증명.** $c = 1 - 2s^2$이라 하면 $-1 < c < 1$이고, 복소수 $e = c + \sqrt{1 - c^2}\,i$는 절댓값이 $1$이고 실수가 아니다. 세 점 $0$, $1$, $e$는 한 직선 위에 있지 않으므로 각 (3)에 의해 $\varphi = \angle_0(1, e)$는 $0 < \varphi < \pi$이고, 각 (2)에 의해 $\cos\varphi = c$이다. 이런 수는 각 (1)에 의해 하나뿐이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos\varphi = 1 - 2(\sin\frac{\varphi}{2})^2$이므로 $(\sin\frac{\varphi}{2})^2 = s^2$이고, 각 (1)에 의해 $\sin\frac{\varphi}{2} > 0$이므로 $\sin\frac{\varphi}{2} = s$이다.

**1의 증명.** $\Gamma$의 중심을 $Z$, 반지름을 $r$이라 하자. $\Gamma$가 끼였다고 하자. $r_2 - r = |Z - M_2| \ge 0$이다. $r = r_2$이면 $Z = M_2$이고 $\delta = |Z - M_1| = r_2 + r_1$이 되어 가정에 어긋난다. 그러므로 $r < r_2$이고 $Z \ne M_2$이다. $|Z - M_1| = r + r_1 > 0$이므로 $Z \ne M_1$이다. 두 원 (1)과 (5)에 의해 $\Gamma$는 $\Gamma_1$에 바깥에서, $\Gamma_2$에 안에서 접한다.

거꾸로 $\Gamma$가 $\Gamma_1$에 바깥에서, $\Gamma_2$에 안에서 접한다고 하자. 두 원 (5)에 의해 $|Z - M_1| = r + r_1$이고 $|Z - M_2| = |r_2 - r| \ne 0$이다. $r > r_2$라면
$$
\begin{aligned}
|Z - M_1| &\le |Z - M_2| + \delta \\
&< (r - r_2) + (r_2 - r_1) \\
&= r - r_1
\end{aligned}
$$
이 되어 앞의 식에 어긋난다. 그러므로 $r < r_2$이고 $|Z - M_2| = r_2 - r$이다.

**2의 증명.** $\delta = 0$이고 $r_2 > r_1$이므로 $s = \frac{r_2 - r_1}{r_2 + r_1}$이다. 중심이 $Z$이고 반지름이 $r$인 원이 끼인 것은 $|Z - C| = r + r_1 = r_2 - r$이라는 말이고, 이것은 $r = \frac{1}{2}(r_2 - r_1)$이고 $|Z - C| = \frac{1}{2}(r_1 + r_2)$라는 말이다. $b = \frac{1}{2}(r_1 + r_2)$로 두면 $r_2 - r_1 = 2bs$이다.

$\Delta$와 $\Delta'$이 끼인 원이고 중심이 $Z$, $Z'$이라 하자. 두 원의 반지름은 모두 $\frac{1}{2}(r_2 - r_1)$이다. 두 원 (1)과 (2)에 의해 $\Delta$와 $\Delta'$이 접하는 것은 정확히 $|Z' - Z| = r_2 - r_1 = 2bs$일 때이다. $|Z' - C| = |Z - C| = b$이므로 $Z' - C = \exp(i\theta)(Z - C)$인 실수 $\theta$가 있다([[polar-form|극형식과 편각]]). 이때
$$
\begin{aligned}
|Z' - Z|^2 &= b^2\,|\exp(i\theta) - 1|^2 \\
&= b^2(2 - 2\cos\theta)
\end{aligned}
$$
이므로, 두 원이 접하는 것은 정확히 $\cos\theta = 1 - 2s^2 = \cos\varphi$일 때이다. 코사인과 사인의 제곱의 합은 $1$이므로([[cosine-and-sine|코사인과 사인]]의 (4)) 이것은 $\exp(i\theta)$가 $\exp(i\varphi)$나 $\exp(-i\varphi)$라는 말이다. 곧 $Z'$은 $\operatorname{turn}_{C,\varphi}(Z)$이거나 $\operatorname{turn}_{C,-\varphi}(Z)$이다. 회전은 등거리사상이므로([[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (1)) $\Delta$를 중심이 옮겨지고 반지름이 같은 원으로 옮긴다([[isometries-of-the-plane|평면의 등거리사상]]의 (3)). 그러므로 접하는 원은 진술의 두 원이다. $0 < 2\varphi < 2\pi$이므로 $\exp(2i\varphi) \ne 1$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)), $Z \ne C$이므로 두 원은 서로 다르다.

**3의 증명.** $r_2 > r_1 + \delta$이므로 $\delta^2 + r_1^2 - r_2^2 < \delta^2 + r_1^2 - (r_1 + \delta)^2 = -2r_1\delta$이고 $a < -r_1$이다. $t = a + \sqrt{a^2 - r_1^2}$, $t' = a - \sqrt{a^2 - r_1^2}$으로 두면
$$
t' < t, \quad t + t' = 2a, \quad tt' = r_1^2
$$
이다. 곱이 양수이고 합이 음수이므로 둘 다 음수이다. $|t| < |t'|$이고 $|t|\,|t'| = r_1^2$이므로 $|t| < r_1 < |t'|$이다.

(i) $P = M_1 + tu$, $P' = M_1 + t'u$이고 $|u| = 1$이므로 $\operatorname{Inv}_{M_1,r_1}(P) = M_1 + \frac{r_1^2}{t}u = P'$이다. $M_2 = M_1 + \delta u$이므로 $P - M_2 = (t - \delta)u$, $P' - M_2 = (t' - \delta)u$이고
$$
\begin{aligned}
&(t - \delta)(t' - \delta) \\
&\quad = r_1^2 - 2a\delta + \delta^2 = r_2^2
\end{aligned}
$$
이다. $t - \delta < 0$이므로 $P \ne M_2$이고 같은 셈으로 $\operatorname{Inv}_{M_2,r_2}(P) = P'$이다. $|P - M_1| = |t| < r_1$이고 $|P - M_2| \le |t| + \delta < r_1 + \delta < r_2$이므로 $P$는 두 원의 안쪽에 있다. 반전 (2)에 의해 $P'$은 두 원의 바깥쪽에 있다.

(ii) $k_j = |P - M_j|/r_j$라 하자. $0 < k_j < 1$이다. [[circle-of-apollonius|거리의 비가 일정한 점]]의 (4)에 의해 $\Gamma_j$는 $P$, $P'$에서의 거리의 비가 $k_j$인 점 전체이다. 그 항목의 (6)에서 $A = P$, $B = P'$으로 두면, $\Gamma_j$의 상은 중심이 $\operatorname{Inv}_{P',R}(P)$이고 $P'$을 지나지 않는 원이다. 이 원이 $\Gamma_j^{*}$이다. $\Gamma_1$의 점은 모두 $\Gamma_2$의 안쪽에 있고 $P'$은 $\Gamma_2$의 바깥쪽에 있으므로, 도형 (4)의 (ii)에 의해 $\Gamma_1^{*}$의 점은 모두 $\Gamma_2^{*}$의 안쪽에 있다. 중심이 같으므로 $\rho_1 < \rho_2$이다.

$v = \operatorname{iv}(\Gamma_1, \Gamma_2)$라 하자. 불변량 (5)의 두 식에 의해
$$
\begin{aligned}
(r_1 + r_2)^2 - \delta^2 &= 2r_1r_2(v + 1), \\
(r_1 - r_2)^2 - \delta^2 &= 2r_1r_2(v - 1)
\end{aligned}
$$
이므로 $s^2 = \frac{v - 1}{v + 1}$이다. $P'$은 두 원의 바깥쪽에 있으므로 두 원에 대한 방멱이 모두 양수이고, 불변량 (6)에 의해 $\operatorname{iv}(\Gamma_1^{*}, \Gamma_2^{*}) = v$이다. 같은 식을 $\Gamma_1^{*}$, $\Gamma_2^{*}$에 쓰면 $\bigl(\frac{\rho_2 - \rho_1}{\rho_2 + \rho_1}\bigr)^2 = \frac{v - 1}{v + 1} = s^2$이다. 두 수가 모두 양수이므로 같다.

(iii) 먼저 (가) 점 $X$가 $\Gamma_2$의 바깥쪽에 있고 $\Gamma$가 끼인 원이면 $X$는 $\Gamma$의 바깥쪽에 있다. $\Gamma$의 중심이 $Z$, 반지름이 $r$이면
$$
\begin{aligned}
|X - Z| &\ge |X - M_2| - |Z - M_2| \\
&> r_2 - (r_2 - r) = r
\end{aligned}
$$
이기 때문이다.

$\Gamma$가 $\Gamma_1$과 $\Gamma_2$ 사이에 끼였다고 하자. (가)에 의해 $P'$은 $\Gamma$의 바깥쪽에 있다. 따라서 $\Gamma^{*}$은 원이고(도형 (4)), $\Gamma$, $\Gamma_1$, $\Gamma_2$에 대한 $P'$의 방멱이 모두 양수이므로 불변량 (6)에 의해 $\operatorname{iv}(\Gamma^{*}, \Gamma_j^{*}) = \operatorname{iv}(\Gamma, \Gamma_j)$이다. (1)과 불변량 (5)에 의해 이 값은 $j = 1$이면 $-1$, $j = 2$이면 $1$이다. $\Gamma \ne \Gamma_2$이고 반전한 도형을 다시 반전하면 처음 도형이므로(도형 (5)) $\Gamma^{*} \ne \Gamma_2^{*}$이다. 다시 불변량 (5)에 의해 $\Gamma^{*}$은 $\Gamma_1^{*}$에 바깥에서, $\Gamma_2^{*}$에 안에서 접한다. (ii)에 의해 두 원 $\Gamma_1^{*}$, $\Gamma_2^{*}$도 이 항목의 가정을 만족하므로, (1)에 의해 $\Gamma^{*}$은 그 사이에 끼였다.

거꾸로 $\Gamma'$이 $\Gamma_1^{*}$과 $\Gamma_2^{*}$ 사이에 끼였다고 하자. 도형 (4)의 (i)에 의해 $\Gamma_j^{*}$에 대한 $P'$의 방멱도 양수이므로 $P'$은 두 원의 바깥쪽에 있다. (가)를 이 두 원에 쓰면 $P'$은 $\Gamma'$의 바깥쪽에 있고, 앞 문단의 논법을 그대로 쓰면 $\Gamma'$을 반전한 도형은 $\Gamma_1$과 $\Gamma_2$ 사이에 끼인 원이다. 두 번 반전하면 제자리이므로 전단사이다. 접하는 것에 관한 말은 도형 (6)의 (i)이다.

**4의 증명.** 먼저 $M_1 = M_2 = C$라 하자. 끼인 원의 반지름은 $\frac{1}{2}(r_2 - r_1)$, 중심 $Z$는 $|Z - C| = b$인 점이다. 그 원이 $T$에서 $\Gamma_1$에 접하면 두 원 (5)의 (i)에 의해 $T$는 $C$와 $Z$ 사이에 있으므로, $Z$는 반직선 $CT$의 점 가운데 $C$에서 $b$만큼 떨어진 하나뿐인 점이다([[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (2)). 거꾸로 $Z$를 그 점으로 잡으면 끼인 원이 $\Gamma_1$에 접하고, 접점은 $C$와 $Z$ 사이에서 $C$로부터 $r_1$만큼 떨어진 점이므로 $T$이다. 둘째 말은 (2)이다. 접하는 두 끼인 원의 중심 사이의 거리는 $r_2 - r_1$이고 이것은 두 반지름의 합이므로 바깥에서 접한다.

$M_1 \ne M_2$이면 (3)의 반전으로 옮긴다. $T' = \operatorname{Inv}_{P',R}(T)$라 하면, 끼인 원 $\Gamma$가 $T$에서 $\Gamma_1$에 접하는 것은 정확히 $\Gamma^{*}$이 $T'$에서 $\Gamma_1^{*}$에 접할 때이다(도형 (6)의 (i)). 그러므로 앞의 두 말은 중심이 같은 경우와 (3)의 (iii)에서 나온다. $P'$은 끼인 원의 바깥쪽에 있으므로 불변량 (6)에 의해 두 끼인 원의 반전 불변량도 바뀌지 않는다. 반전한 두 원이 바깥에서 접하면 그 값이 $-1$이므로 처음 두 원도 바깥에서 접한다(불변량 (5)).

**5의 증명.** $M_1 \ne M_2$이면 (3)에 의해 $\Gamma_1$과 $\Gamma_2$ 사이의 슈타이너 고리는 $\Gamma_1^{*}$과 $\Gamma_2^{*}$ 사이의 슈타이너 고리와 하나씩 짝지어지고, 원의 개수와 수 $s$, $\varphi$가 같다. 그러므로 $M_1 = M_2 = C$라 해도 된다.

(i)이면 (iii)이다. $\Delta_1, \dots, \Delta_n$이 슈타이너 고리라 하고 $\Delta_0 = \Delta_n$, $\Delta_{n+1} = \Delta_1$로 두자. $1 \le j \le n$이면 $\Delta_{j-1}$과 $\Delta_{j+1}$은 $\Delta_j$에 접하고, $n \ge 3$이므로 서로 다르다. (2)에 의해 둘은 $\operatorname{turn}_{C,\varphi}(\Delta_j)$와 $\operatorname{turn}_{C,-\varphi}(\Delta_j)$이다(차례는 모른다). $\Delta_2 = \operatorname{turn}_{C,\varepsilon\varphi}(\Delta_1)$인 $\varepsilon \in \{1, -1\}$을 잡자. $\Delta_j = \operatorname{turn}_{C,\varepsilon\varphi}(\Delta_{j-1})$이면 $\Delta_{j-1} = \operatorname{turn}_{C,-\varepsilon\varphi}(\Delta_j)$이므로 $\Delta_{j+1} = \operatorname{turn}_{C,\varepsilon\varphi}(\Delta_j)$이다. [[mathematical-induction|수학적 귀납법]]에 의해 $1 \le j \le n + 1$에서
$$
\Delta_j = \operatorname{turn}_{C,(j-1)\varepsilon\varphi}(\Delta_1)
$$
이다. 이 식을 (나)라 하자. $\Delta_{n+1} = \Delta_1$이고 $\Delta_1$의 중심은 $C$가 아니므로 회전과 평행이동의 (1)에 의해 $n\varphi = 2\pi w$인 정수 $w$가 있다. $0 < \varphi < \pi$이므로 $0 < w < \frac{n}{2}$이고, $\sin\frac{\pi w}{n} = \sin\frac{\varphi}{2} = s$이다. $g = \gcd(w, n)$이 $1$보다 크다고 하자. $m = n/g$는 $\frac{n}{2}$ 이하인 자연수이고 $m\varphi = 2\pi \cdot \frac{w}{g}$이므로 (나)에 의해 $\Delta_{m+1} = \Delta_1$이다. $2 \le m + 1 \le n$이므로 원들이 서로 다르다는 것에 어긋난다. 따라서 $g = 1$이다.

(iii)이면 (ii)이다. $0 < \frac{2\pi w}{n} < \pi$이고 $\cos\frac{2\pi w}{n} = 1 - 2s^2$이므로 $\varphi = \frac{2\pi w}{n}$이다. 끼인 원 $\Delta$에 대하여 $1 \le j \le n$에서 $\Delta_j = \operatorname{turn}_{C,(j-1)\varphi}(\Delta)$로 두자. (2)에 의해 모두 끼인 원이고, $\Delta_{j+1} = \operatorname{turn}_{C,\varphi}(\Delta_j)$이므로 이웃한 둘은 접한다. $n\varphi = 2\pi w$이므로 $\operatorname{turn}_{C,\varphi}(\Delta_n) = \Delta_1$이고 $\Delta_n$과 $\Delta_1$도 접한다. $1 \le i < j \le n$이고 $\Delta_i = \Delta_j$라면 $(j - i)\varphi \in 2\pi\mathbb{Z}$이고, 곧 $n \mid (j - i)w$이다. $\gcd(n, w) = 1$이므로 $n \mid j - i$인데([[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]) $0 < j - i < n$이므로 어긋난다. 그러므로 $n$개의 원은 서로 다르다.

(4)에 의해 끼인 원이 있으므로 (ii)이면 (i)이다.

이제 원 $n$개로 된 고리와 $n'$개로 된 고리가 있다고 하고 그 정수를 $w$, $w'$이라 하자. $n\varphi = 2\pi w$, $n'\varphi = 2\pi w'$이므로 $nw' = n'w$이다. $\gcd(n, w) = 1$이므로 $n \mid n'$이고, 같은 까닭으로 $n' \mid n$이다. 따라서 $n = n'$이고 $w = w'$이다. 마지막으로 $\Delta_1 = \Delta$인 고리는 (나)에 의해 $\varepsilon$으로 정해지고, $\varepsilon = 1$일 때와 $-1$일 때 모두 고리가 된다($-1$일 때는 앞 문단의 고리를 $\Delta_1, \Delta_n, \dots, \Delta_2$로 늘어놓은 것이다). 두 고리는 둘째 원이 다르다.
:::

## 예시와 반례

:::example[반지름이 1 과 3 이고 중심이 같은 두 원]
$s = \frac{3 - 1}{3 + 1} = \frac{1}{2} = \sin\frac{\pi}{6}$이므로 $n = 6$, $w = 1$입니다. 끼인 원은 반지름이 $1$이고 중심이 $2$만큼 떨어져 있습니다. 중심이 $0$이면 여섯 원의 중심은 $\pm 2$, $1 \pm \sqrt{3}\,i$, $-1 \pm \sqrt{3}\,i$입니다. 안쪽 원과 크기가 같은 원 여섯 개가 안쪽 원을 꼭 맞게 둘러쌉니다.
:::

:::example[치우친 두 원 사이의 여섯 원]
$\Gamma_1$은 중심이 $3$이고 반지름이 $3$인 원, $\Gamma_2$는 중심이 $0$이고 반지름이 $10$인 원이라 합시다. $\delta = 3 < 7$이고
$$
s^2 = \frac{7^2 - 3^2}{13^2 - 3^2} = \frac{40}{160} = \frac{1}{4}
$$
이므로 역시 원 여섯 개로 닫힙니다. 중심이 $8$이고 반지름이 $2$인 원에서 시작하면 여섯 원은 차례로 다음과 같습니다.
$$
\begin{array}{c|c}
\text{중심} & \text{반지름} \\ \hline
8 & 2 \\[4pt]
\frac{110 + 40\sqrt{3}\,i}{17} & \frac{40}{17} \\[4pt]
\frac{10 + 40\sqrt{3}\,i}{11} & \frac{40}{11} \\[4pt]
-5 & 5 \\[4pt]
\frac{10 - 40\sqrt{3}\,i}{11} & \frac{40}{11} \\[4pt]
\frac{110 - 40\sqrt{3}\,i}{17} & \frac{40}{17}
\end{array}
$$
크기가 $2$에서 $5$까지 바뀌지만 이웃한 두 원은 모두 접합니다.

(3)의 두 점은 $P = \frac{10}{3}$, $P' = 30$입니다. 실제로 $\frac{10}{3} \cdot 30 = 10^2$이고, $3$에서 잰 거리의 곱은 $\frac{1}{3} \cdot 27 = 3^2$입니다. $R = \sqrt{240}$으로 잡아 $30$을 중심으로 반전하면 두 원은 중심이 모두 $21$이고 반지름이 $1$과 $3$인 원이 됩니다. 앞의 예를 옮겨 놓은 것입니다.
:::

:::example[두 바퀴를 돌아 닫히는 고리]
$s = \sin\frac{2\pi}{5}$로 두고 중심이 같고 반지름이 $1 - s$, $1 + s$인 두 원을 잡으면 $n = 5$, $w = 2$입니다. 끼인 원의 반지름은 $s$, 중심까지의 거리는 $1$이고, 이웃으로 갈 때마다 $\frac{4\pi}{5}$만큼 돌아 다섯 번 만에 $4\pi$를 돕니다. $\Delta_1$에서 $\frac{2\pi}{5}$만큼 돌린 자리에 있는 원은 이웃이 아니고, $\Delta_1$과 중심 사이의 거리가 $2\sin\frac{\pi}{5}$입니다. 이 거리는 반지름의 합 $2\sin\frac{2\pi}{5}$보다 작으므로 두 원은 두 점에서 만납니다.
:::

:::counterexample[반지름이 1 과 2 이고 중심이 같은 두 원에서는 닫히지 않는다]
$s = \frac{1}{3}$이므로 $\cos\varphi = \frac{7}{9}$입니다. 어떤 자연수 $n$에서도 $\cos(n\varphi) = 1$이 아님을 보이겠습니다. $b_n = 2 \cdot 9^n\cos(n\varphi)$로 두면 $b_0 = 2$, $b_1 = 14$이고, 덧셈정리에서 $\cos((n+1)\varphi) + \cos((n-1)\varphi) = 2\cos\varphi\cos(n\varphi)$이므로
$$
b_{n+1} = 14b_n - 81b_{n-1}
$$
입니다. 그러므로 $b_n$은 모두 정수이고, $n \ge 1$이면 $3$의 배수가 아닙니다. $b_1 = 14$가 $3$의 배수가 아니고, $b_n$이 $3$의 배수가 아니면 $14b_n$에 $3$의 배수를 더한 $b_{n+1}$도 아니기 때문입니다. $\cos(n\varphi) = 1$이라면 $b_n = 2 \cdot 9^n$이 $3$의 배수여야 하므로 그런 $n$은 없습니다. 원을 아무리 많이 이어 붙여도 처음 원으로 돌아오지 않습니다.
:::

:::counterexample[서로 다르다는 조건을 빼면 뜻이 없어진다]
$\Delta$와 $\Delta'$이 접하는 두 끼인 원이면 $\Delta$, $\Delta'$, $\Delta$, $\Delta'$은 이웃끼리 접하고 마지막과 처음도 접합니다. 원이 서로 달라야 한다는 조건이 없으면, 방금 본 반지름 $1$과 $2$의 두 원에도 원 네 개로 된 고리가 있다고 해야 합니다.
:::

## 확인 질문

:::check[원 세 개나 네 개로 닫히려면 중심이 같은 두 원의 반지름의 비가 얼마여야 하는가?]
$s = \frac{r_2 - r_1}{r_2 + r_1}$을 풀면 $\frac{r_2}{r_1} = \frac{1 + s}{1 - s}$입니다. $n = 3$이나 $4$이면 $w = 1$뿐입니다. $n = 3$이면 $s = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$이므로 비는 $7 + 4\sqrt{3}$이고, $n = 4$이면 $s = \sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$이므로 비는 $3 + 2\sqrt{2}$입니다.
:::

:::check[(3)에서 $P'$ 대신 $P$를 중심으로 반전하면 어떻게 되는가?]
이때도 두 원의 중심이 같아집니다. 거리의 비가 일정한 점의 (6)에서 두 점의 자리를 바꾸면 됩니다. 다만 $P$는 두 원의 안쪽에 있으므로 안팎이 뒤집혀, $\Gamma_1$을 반전한 원이 바깥쪽 원이 되고 $\Gamma_2$를 반전한 원이 안쪽 원이 됩니다. 치우친 두 원의 예에서 $\frac{10}{3}$을 중심으로 반전하면 두 원의 중심은 같고, $\Gamma_1$에서 나온 원의 반지름이 $\Gamma_2$에서 나온 원의 반지름의 $3$배입니다.
:::

:::check[치우친 두 원의 예에서 다른 끼인 원에서 시작하면 여섯 원의 크기도 같은가?]
아닙니다. 개수 $6$은 같지만 크기는 달라집니다. 끼인 원의 반지름을 $r$, 중심의 실수부를 $x$라 하면 $(10 - r)^2 - (3 + r)^2 = 6x - 9$이므로 $x = \frac{50 - 13r}{3}$입니다. 표의 여섯 원 어느 것과도 반지름이 다른 끼인 원, 예를 들어 반지름이 $3$인 원에서 시작하면 여섯 원의 크기의 모임이 표와 다릅니다. 그런 원의 중심은 $x = \frac{11}{3}$이고 $0$에서 $7$만큼 떨어져 있습니다.
:::
