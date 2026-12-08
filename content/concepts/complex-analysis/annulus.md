---
title: 원환 영역
title_en: Annuli
aliases: [원환, 고리 영역, annulus, annular region, ann]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "한 점에서의 거리가 두 실수 사이에 엄격히 놓인 복소수 전체를 원환 영역으로 정의한다. 원환 영역이 영역이라는 것, 안쪽 반지름이 0 이면 중심을 뺀 열린 원판이라는 것, 그 안의 원과 원호와 닫힌 원환과 일정한 원판이 그 안에 든다는 것, 닫힌 원환이 콤팩트라는 것, 원환 영역은 별 모양이 아니라는 것, 그리고 바깥쪽에 끝이 없는 집합과의 관계를 증명한다."
requires: [absolute-value, circular-arc-path, compact-space, compact-subsets-of-complex-plane, complex-field, complex-number, complex-plane-as-metric-space, complex-triangle-inequality, connected-space, connected-subsets-of-reals, continuous-image-of-connected, family-of-sets, function, image-and-preimage, interval, modulus-of-complex-number, open-ball, open-set-in-metric-space, order-properties-of-reals, path-in-the-complex-plane, star-shaped-open-set, union-of-connected-sets, zero-derivative-on-a-region]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Definition 4.4.1 (p.103) 과 그 뒤 문단 (p.104), Theorem 4.4.2 (p.104) 와 그 증명 (p.105), 정리 뒤 1/(1 − z) 의 전개 (p.107), Exercise 4.4.5 (p.108); 6.3절 Riemann mapping theorem, Exercise 6.3.6 (p.159)"
    checked: original
    note: "출처 Definition 4.4.1(p.103)은 0 ≤ r₁ < r₂ ≤ ∞ 인 r₁, r₂ 에 대하여 ann(p; r₁, r₂) = {z ∈ ℂ : r₁ < |z − p| < r₂} 로 정의하고, 같은 정의 안에서(p.103) 0 < r₁ < r₂ < ∞ 일 때 이것을 annulus 라 부르고, 그 뒤 문단(p.104)에서 ann(p; 0, r) 은 중심을 뺀 원판 Δ_r(p) ∖ {p}, ann(p; r, ∞) 는 닫힌 원판의 여집합이라고 적는다. 출처의 각주(p.104)는 중심을 뺀 원판도 annulus 라 부르지 말자고 적는다. 이 사이트는 같은 기호를 0 ≤ R₁ < R₂ 이고 R₂ 가 실수인 경우에만 쓰고, 안쪽 반지름이 0 인 경우도 '원환 영역'이라 부른다. (3)은 출처가 ann(p; 0, r) 에 대해 적는 것과 같고, 출처가 ann(p; r, ∞) 로 쓰는 집합은 (7)이 기호 없이 다룬다. 출처 Theorem 4.4.2(p.104)는 원환 위의 정칙함수의 로랑 전개이고, 그 증명(p.105)은 r₁ < s₁ < s₂ < r₂ 인 두 원의 차로 된 순환을 쓴다. (4)의 원과 (5)의 닫힌 원환은 그 증명이 쓰는 원과 같은 범위의 것이다. 출처는 정리 뒤(p.107)에서 1/(1 − z) 를 ann(0; 1, ∞) = ℂ ∖ 𝔻 에서 전개한다. 확인 질문 '집합 1 < |z| 의 점 100 을 품는 원환 영역 하나는?'의 집합 1 < |z| 는 이 집합과 같다. 예시 '중심이 0 이고 반지름이 1 과 2 사이인 원환 영역'의 ann(0; 1, 2) 는 출처 Exercise 4.4.5 의 b)(p.108)와 Exercise 6.3.6(p.159)의 집합과 같고, 예시 '구멍 뚫린 단위원판'의 ann(0; 0, 1) 은 Exercise 4.4.5 의 a)와 Exercise 6.3.6 의 𝔻 ∖ {0} 과 같다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, source/sec_LaurentSeries.ptx:62–100, 195–213; Classification of Singularities 절, source/sec_classificationsingul.ptx:14–23; Elementary Topology of the Plane 절의 원판의 예, source/sec_topologyintro.ptx:387–408; 1장 연습문제, source/exercises-chap1.ptx:903–911"
    checked: original
    note: "출처는 로랑 급수가 수렴하는 집합을 A = {z ∈ ℂ : R₁ < |z − z₀| < R₂} 로 쓰고(sec_LaurentSeries.ptx:62–100), 이 집합을 annulus 라 부른다(89줄). Theorem holomorphiclaurent(195–213)도 같은 꼴의 집합 위에서 진술한다. 출처는 중심을 뺀 원판을 punctured disk D′[z₀, R] = {z ∈ ℂ : 0 < |z − z₀| < R} = D[z₀, R] ∖ {z₀} 로 정의하고 D′[z₀, ∞] := ℂ ∖ {z₀} 로 넓힌다(sec_classificationsingul.ptx:14–23). 앞의 것은 (3)과, 뒤의 것은 (7)의 (iii)과 같은 집합이다. 1장 연습문제(exercises-chap1.ptx:903–911)는 원환 2 < |z| < 3 이 연결인 열린집합이라고 적는다. (2)의 특별한 경우이다. 출처의 원판의 예(sec_topologyintro.ptx:387–408)는 중심을 뺀 단위원판이 열린집합이고 연결이라고 적고((2)를 R₁ = 0 에 쓴 것과 같은 내용), −1/2 과 1/2 을 잇는 데 0 을 지날 수 없어 선분이 셋 필요하다고 적는다. (6)의 선분이 중심을 지난다는 것과 같은 발상이고, 예시 '구멍 뚫린 단위원판'의 1/2 에서 −1/2 로 가는 선분은 이 예와 같은 점들이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리 $d$, 열린 공 $B(c, \rho)$와 닫힌 공 $C(c, \rho)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합과 닫힌집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이며, 콤팩트 부분집합은 [[compact-space]], 연결 부분집합은 [[connected-space]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 별 모양과 별 모양 열린집합은 [[star-shaped-open-set|별 모양 열린집합]]의 것이다. 원 경로 $\gamma_{a,r}$, 선분 경로 $\sigma_{z,w}$와 경로의 상은 [[path-in-the-complex-plane|경로]], 원호 경로 $\gamma_{a,r}^{[\alpha,\beta]}$는 [[circular-arc-path|원호 경로]]의 것이다.

**원환 영역.** $a$를 복소수, $R_1$, $R_2$를 $0 \le R_1 < R_2$인 실수라 하자. 집합
$$
\begin{aligned}
&\operatorname{ann}(a; R_1, R_2) \\
&\quad = \{z \in \mathbb{C} : R_1 < |z - a| < R_2\}
\end{aligned}
$$
를 중심이 $a$이고 안쪽 반지름이 $R_1$, 바깥 반지름이 $R_2$인 **원환 영역**(annulus)이라 한다. $R_2$는 늘 실수이고, 바깥쪽에 끝이 없는 집합 $\{z \in \mathbb{C} : R_1 < |z - a|\}$에는 기호를 두지 않는다((7)). 위상수학 2 의 원환면(두 원의 곱공간)과 다른 대상이다.

다음이 성립한다. 아래에서 $a$는 복소수, $R_1$, $R_2$는 $0 \le R_1 < R_2$인 실수이고 $U = \operatorname{ann}(a; R_1, R_2)$이다.

1. (그 안에 드는 원판) 복소수 $c$와 양의 실수 $\rho$가 $\rho \le R_2 - |c - a|$이고 $\rho \le |c - a| - R_1$이면 $B(c, \rho) \subseteq U$이다.
2. (영역) $U$는 열린집합이고 영역이다. 곧 $\mathbb{C}$의 연결 부분집합이다.
3. (구멍 뚫린 원판) $R_1 = 0$이면 $U = B(a, R_2) - \{a\}$이다.
4. (원, 원호, 작은 원환) $R_1 < r < R_2$인 실수 $r$에 대하여 원 경로 $\gamma_{a,r}$의 상과, $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에서 원호 경로 $\gamma_{a,r}^{[\alpha,\beta]}$의 상은 $U$의 부분집합이다. $R_1 \le R_1' < R_2' \le R_2$인 실수 $R_1'$, $R_2'$에 대하여 $\operatorname{ann}(a; R_1', R_2') \subseteq U$이다.
5. (닫힌 원환) $r_1$, $r_2$가 $R_1 < r_1 \le r_2 < R_2$인 실수이면 $A = \{z \in \mathbb{C} : r_1 \le |z - a| \le r_2\}$는 $\mathbb{C}$의 공집합이 아닌 콤팩트 부분집합이고 $A \subseteq U$이다.
6. (별 모양이 아니다) $p \in U$이면 $2a - p \in U$이고, 선분 경로 $\sigma_{p,\,2a-p}$의 상은 $a$를 원소로 갖지만 $a \notin U$이다. 따라서 $U$는 그 어느 점에 대해서도 별 모양이 아니고, 별 모양 열린집합이 아니다.
7. (바깥쪽에 끝이 없는 집합) $0 \le R_1$인 실수 $R_1$에 대하여 $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$로 두자.
   - (i) $V$는 열린집합이고, $R_1 < R_2$인 모든 실수 $R_2$에서 $\operatorname{ann}(a; R_1, R_2) \subseteq V$이다.
   - (ii) $z \in V$이면 $z \in \operatorname{ann}(a; R_1, |z - a| + 1)$이다. 또 $R_1 < r$인 실수 $r$에 대하여 $\gamma_{a,r}$의 상은 $\operatorname{ann}(a; R_1, r + 1)$의 부분집합이다.
   - (iii) $R_1 = 0$이면 $V = \mathbb{C} - \{a\}$이다.
:::

:::english
**Annulus.** Let $a$ be a complex number and $R_1$, $R_2$ real numbers with $0 \le R_1 < R_2$. The set
$$
\begin{aligned}
&\operatorname{ann}(a; R_1, R_2) \\
&\quad = \{z \in \mathbb{C} : R_1 < |z - a| < R_2\}
\end{aligned}
$$
is called the **annulus** with center $a$, inner radius $R_1$ and outer radius $R_2$. Here $R_2$ is always a real number; the set $\{z \in \mathbb{C} : R_1 < |z - a|\}$, unbounded outward, gets no symbol (see (7)). This is a different object from the torus of Topology II.

The following hold. Below, $a$ is a complex number, $R_1$, $R_2$ are real numbers with $0 \le R_1 < R_2$, and $U = \operatorname{ann}(a; R_1, R_2)$.

1. (Discs inside) If a complex number $c$ and a positive real number $\rho$ satisfy $\rho \le R_2 - |c - a|$ and $\rho \le |c - a| - R_1$, then $B(c, \rho) \subseteq U$.
2. (Region) $U$ is open and a region; that is, it is a connected subset of $\mathbb{C}$.
3. (Punctured disc) If $R_1 = 0$, then $U = B(a, R_2) - \{a\}$.
4. (Circles, arcs, smaller annuli) For a real number $r$ with $R_1 < r < R_2$, the image of the circle path $\gamma_{a,r}$ and, for all real $\alpha < \beta$, the image of the arc path $\gamma_{a,r}^{[\alpha,\beta]}$ are subsets of $U$. For real numbers $R_1'$, $R_2'$ with $R_1 \le R_1' < R_2' \le R_2$, $\operatorname{ann}(a; R_1', R_2') \subseteq U$.
5. (Closed annulus) If $r_1$, $r_2$ are real numbers with $R_1 < r_1 \le r_2 < R_2$, then $A = \{z \in \mathbb{C} : r_1 \le |z - a| \le r_2\}$ is a nonempty compact subset of $\mathbb{C}$ and $A \subseteq U$.
6. (Not star-shaped) If $p \in U$, then $2a - p \in U$, and the image of the segment path $\sigma_{p,\,2a-p}$ contains $a$, while $a \notin U$. Hence $U$ is star-shaped with respect to none of its points, and it is not a star-shaped open set.
7. (The set unbounded outward) For a real number $R_1$ with $0 \le R_1$, put $V = \{z \in \mathbb{C} : R_1 < |z - a|\}$.
   - (i) $V$ is open, and $\operatorname{ann}(a; R_1, R_2) \subseteq V$ for every real $R_2$ with $R_1 < R_2$.
   - (ii) If $z \in V$, then $z \in \operatorname{ann}(a; R_1, |z - a| + 1)$. Also, for a real number $r$ with $R_1 < r$, the image of $\gamma_{a,r}$ is a subset of $\operatorname{ann}(a; R_1, r + 1)$.
   - (iii) If $R_1 = 0$, then $V = \mathbb{C} - \{a\}$.
:::

## 직관

원환 영역은 중심이 같은 두 원 사이의 고리 모양의 띠에서 두 원 자체를 뺀 것입니다. 안쪽 반지름이 $0$이면 안쪽 원이 점 하나로 줄어들어, 열린 원판에서 중심 한 점만 뺀 것이 됩니다((3)). 함수가 한 점에서만 정의되지 않거나 정칙이 아닐 때, 그 점 둘레의 구멍 뚫린 원판이 그 함수를 살펴볼 자리가 됩니다.

(1)은 원환 영역 안의 한 점 $c$에서 바깥 원까지의 여유 $R_2 - |c - a|$와 안쪽 원까지의 여유 $|c - a| - R_1$이 둘 다 $\rho$ 이상이면, $c$를 중심으로 반지름 $\rho$인 원판이 통째로 원환 영역 안에 든다는 것입니다. 두 여유 가운데 하나라도 $\rho$보다 작으면 원판이 원 하나를 넘어갈 수 있습니다.

(6)이 이 단원에서 새 도구가 필요한 까닭입니다. 앞 강의의 코시 정리는 별 모양 열린집합에서만 증명되었는데, 원환 영역의 어느 점에서 보아도 정반대편의 점으로 가는 선분은 중심 $a$를 지나고 $a$는 원환 영역 밖에 있습니다. 그래서 원환 영역 전체에 앞 강의의 코시 정리를 바로 쓸 수는 없고, [[splitting-integrals-over-circles|원 위의 적분 쪼개기]]의 (4)처럼 띠를 조각으로 잘라 조각마다 원판에서 쓰는 길이 필요합니다.

(7)의 집합은 바깥 반지름이 없는 원환 영역처럼 보이지만, 이 사이트는 반지름에 $\infty$를 쓰지 않으므로 이것을 원환 영역이라 하지 않습니다. 대신 그 점 하나하나와 그 안의 원 하나하나가 어떤 원환 영역 안에 든다는 것을 (ii)로 두어, 원환 영역에 대한 진술을 옮겨 쓸 수 있게 합니다.

## 증명

:::idea
모든 것은 $|z - a|$에 대한 부등식이다. (1)은 삼각부등식과 역삼각부등식으로, (2)의 연결은 같은 점 하나를 지나는 원과 선분들의 합집합으로, (5)의 닫힘은 여집합의 점 주위의 원판으로 보인다. (6)은 $p$와 $2a - p$의 중점이 $a$라는 계산이다.
:::

:::hint
(2)에서 $m = (R_1 + R_2)/2$로 두고, $R_1 < s < R_2$인 $s$마다 반지름 $s$인 원과 $a + s$에서 $a + m$으로 가는 선분의 합집합을 생각하라. 이 집합들은 모두 점 $a + m$을 지난다.
:::

:::proof
아래에서 [[modulus-of-complex-number]]을 "절댓값", [[complex-triangle-inequality|복소수의 삼각부등식]]을 "삼각부등식", [[complex-plane-as-metric-space|복소평면의 거리]]를 "거리", [[path-in-the-complex-plane|경로]]를 "경로"로 줄여 쓴다. 거리의 (3)에 의해 $B(c, \rho) = \{w \in \mathbb{C} : |w - c| < \rho\}$이다.

**1의 증명.** $w \in B(c, \rho)$라 하자. 삼각부등식 (5)에 의해 $|w - a| \le |w - c| + |c - a| < \rho + |c - a| \le R_2$이다. 삼각부등식 (4)에 의해 $|c - a| - |w - a| \le |(c - a) - (w - a)| = |c - w| = |w - c|$이므로 $|w - a| \ge |c - a| - |w - c| > |c - a| - \rho \ge R_1$이다. 따라서 $w \in U$이다.

**2의 증명.** 열린집합: $z \in U$이면 $\rho = \min(R_2 - |z - a|,\ |z - a| - R_1)$은 양의 실수이고 (1)을 $c = z$로 쓰면 $B(z, \rho) \subseteq U$이다. [[open-set-in-metric-space]]의 정의에 의해 $U$는 열린집합이다.

연결: $m = (R_1 + R_2)/2$로 두면 $R_1 < m < R_2$이다. $R_1 < s < R_2$인 실수 $s$마다 $C_s$를 원 경로 $\gamma_{a,s}$의 상과 선분 경로 $\sigma_{a+s,\,a+m}$의 상의 합집합이라 하자. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 2\pi]$와 $[0, 1]$은 $\mathbb{R}$의 연결 부분집합, 곧 부분공간으로 연결공간이고, 경로 (1)에 의해 두 경로는 연속이므로 [[continuous-image-of-connected|연결집합의 연속 상]]의 (1)에 의해 두 상은 $\mathbb{C}$의 연결 부분집합이다. 두 상은 모두 $\gamma_{a,s}(0) = a + s = \sigma_{a+s,\,a+m}(0)$을 원소로 가지므로 [[union-of-connected-sets|연결집합의 합집합]]의 (2)에 의해 $C_s$는 연결 부분집합이다. 조건 "$R_1 < s < R_2$인 어떤 실수 $s$에서 $C = C_s$"를 만족하는 $\mathbb{C}$의 부분집합 $C$ 전체의 집합족을 $\mathcal{C}$라 하자([[family-of-sets|집합족]]). $\mathcal{C}$의 원소는 모두 $\sigma_{a+s,\,a+m}(1) = a + m$을 원소로 가지므로, 연결집합의 합집합의 (1)에 의해 $\bigcup \mathcal{C}$는 연결 부분집합이다.

$\bigcup \mathcal{C} = U$임을 보이자. $z \in C_s$라 하자. $z$가 $\gamma_{a,s}$의 상에 있으면 경로 (3)에 의해 $|z - a| = s$이므로 $z \in U$이다. $z$가 선분의 상에 있으면 $0 \le \lambda \le 1$인 $\lambda$로 $z = a + s + \lambda(m - s) = a + (s + \lambda(m - s))$이고, 실수 $u = s + \lambda(m - s)$는 $s$와 $m$ 사이에 있으므로 $R_1 < u < R_2$이며 $0 < u$이다. 절댓값 (5)에 의해 $|z - a| = u$이므로 $z \in U$이다. 거꾸로 $z \in U$이면 $s = |z - a|$는 $R_1 < s < R_2$이고, 경로 (3)에 의해 $z$는 $\gamma_{a,s}$의 상에 있으므로 $z \in C_s \subseteq \bigcup \mathcal{C}$이다. 따라서 $U$는 연결 부분집합이고, 열린집합이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 정의에 의해 영역이다.

**3의 증명.** $R_1 = 0$이면 $z \in U$인 것은 정확히 $0 < |z - a|$이고 $|z - a| < R_2$일 때이다. 절댓값 (1)에 의해 $0 < |z - a|$인 것은 정확히 $z \ne a$일 때이고, 거리의 (3)에 의해 $|z - a| < R_2$인 것은 정확히 $z \in B(a, R_2)$일 때이다.

**4의 증명.** 경로 (3)과 [[circular-arc-path|원호 경로]]의 (1)에 의해 두 상의 점 $z$는 $|z - a| = r$이므로 $z \in U$이다. $z \in \operatorname{ann}(a; R_1', R_2')$이면 $R_1 \le R_1' < |z - a| < R_2' \le R_2$이므로 $z \in U$이다.

**5의 증명.** $a + r_1 \in A$이므로($|r_1| = r_1$) $A$는 공집합이 아니다. $z \in A$이면 $R_1 < r_1 \le |z - a| \le r_2 < R_2$이므로 $A \subseteq U$이다. $A$의 점 $z$는 삼각부등식 (2)에 의해 $|z| \le |z - a| + |a| \le r_2 + |a|$이므로 $A$는 유계이다.

$A$가 닫힌집합임을 [[open-set-in-metric-space]]의 (3)으로 보이자. $z \notin A$이면 $|z - a| < r_1$이거나 $r_2 < |z - a|$이다. 앞의 경우 $\rho = r_1 - |z - a|$로 두면, $w \in B(z, \rho)$에서 삼각부등식 (5)에 의해 $|w - a| \le |w - z| + |z - a| < r_1$이므로 $w \notin A$이다. 뒤의 경우 $\rho = |z - a| - r_2$로 두면, (1)의 증명과 같이 삼각부등식 (4)에 의해 $|w - a| \ge |z - a| - |w - z| > r_2$이므로 $w \notin A$이다. 어느 경우에나 $B(z, \rho) \cap A = \emptyset$이다. 따라서 $A$는 닫힌집합이고, [[compact-subsets-of-complex-plane|복소평면의 콤팩트 부분집합]]의 (1)에 의해 콤팩트 부분집합이다.

**6의 증명.** $|(2a - p) - a| = |a - p| = |p - a|$이므로(절댓값 (2)에서 $|-w| = |w|$) $2a - p \in U$이다. 체의 법칙으로 $\sigma_{p,\,2a-p}(1/2) = p + \tfrac{1}{2}\bigl((2a - p) - p\bigr) = a$이므로 $a$는 선분 경로의 상의 원소이다. $|a - a| = 0 \le R_1$이므로 $a \notin U$이다. 따라서 어느 $p \in U$에 대해서도 $\sigma_{p,\,2a-p}$의 상은 $U$의 부분집합이 아니고, [[star-shaped-open-set|별 모양 열린집합]]의 정의에 의해 $U$는 $p$에 대해 별 모양이 아니다.

**7의 증명.** (i) $z \in V$이면 $\rho = |z - a| - R_1$은 양수이고, (1)의 증명의 둘째 부등식과 같이 $w \in B(z, \rho)$에서 $|w - a| > |z - a| - \rho = R_1$이므로 $B(z, \rho) \subseteq V$이다. $\operatorname{ann}(a; R_1, R_2)$의 점은 $R_1 < |z - a|$를 만족하므로 $V$의 원소이다.

(ii) $z \in V$이면 $0 \le R_1 < |z - a| < |z - a| + 1$이다. $R_1 < r$이면 경로 (3)에 의해 $\gamma_{a,r}$의 상의 점 $z$는 $R_1 < r = |z - a| < r + 1$을 만족한다.

(iii) 절댓값 (1)에 의해 $0 < |z - a|$인 것은 정확히 $z \ne a$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[중심이 0 이고 반지름이 1 과 2 사이인 원환 영역]
$\operatorname{ann}(0; 1, 2)$는 $1 < |z| < 2$인 복소수 전체입니다. $3i/2$는 $|3i/2| = 3/2$이므로 원소이고, $1$과 $2$는 경계의 원 위에 있으므로 원소가 아닙니다. $c = 3/2$에서 두 여유는 $2 - 3/2 = 1/2$와 $3/2 - 1 = 1/2$이므로 (1)에 의해 $B(3/2, 1/2) \subseteq \operatorname{ann}(0; 1, 2)$입니다. 반지름을 키운 $B(3/2, 1/2 + \varepsilon)$($0 < \varepsilon \le 1/2$)에는 점 $1 - \varepsilon/2$가 듭니다($|(1 - \varepsilon/2) - 3/2| = 1/2 + \varepsilon/2 < 1/2 + \varepsilon$). 그런데 $0 < 1 - \varepsilon/2 < 1$이므로 이 점은 원환 영역 밖에 있습니다.
:::

:::example[구멍 뚫린 단위원판]
(3)에 의해 $\operatorname{ann}(0; 0, 1) = B(0, 1) - \{0\}$입니다. 함수 $z^{-1}$은 이 집합 위에서 정칙이지만 $0$에서는 정의되지 않습니다. (2)에 의해 이 집합은 영역이고, (6)에 의해 별 모양이 아닙니다. 예컨대 $1/2$에서 $-1/2$로 가는 선분은 $0$을 지납니다.
:::

:::counterexample[안쪽 반지름과 바깥 반지름이 같으면]
정의는 $R_1 < R_2$를 요구합니다. $R_1 = R_2 = 1$로 같은 식을 쓰면 $\{z : 1 < |z| < 1\}$은 공집합이고, 이 집합에는 (4)와 (5)가 말하는 원이나 닫힌 원환이 하나도 들지 않습니다. 반지름이 $1$인 원 위의 점들은 $1 < |z|$를 만족하지 않으므로 이 집합에 들지 않습니다.
:::

## 확인 질문

:::check[2i 는 ann(0; 1, 2) 의 원소인가? ann(i; 1, 2) 의 원소인가?]
$|2i| = 2$이므로 $\operatorname{ann}(0; 1, 2)$의 원소가 아닙니다. $|2i - i| = |i| = 1$이므로 $\operatorname{ann}(i; 1, 2)$의 원소도 아닙니다. 두 경우 모두 경계의 원 위에 있습니다.
:::

:::check[집합 1 < |z| 의 점 100 을 품는 원환 영역 하나는?]
(7)의 (ii)에 의해 $100 \in \operatorname{ann}(0; 1, 101)$입니다. 바깥 반지름이 $100$보다 큰 실수이면 어느 것이나 됩니다.
:::
