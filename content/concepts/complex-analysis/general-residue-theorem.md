---
title: 감는 수로 쓴 유수 정리
title_en: The Residue Theorem in Terms of Winding Numbers
aliases: [일반 유수 정리, 유수 정리의 호몰로지 꼴, general residue theorem, residue theorem for cycles, homology form of the residue theorem]
kind: theorem
field: complex-analysis
msc: ["30E20"]
level: undergrad
summary: 열린집합 U 에서 유한 개의 점을 뺀 집합 위의 정칙함수 f 를 유한 개의 닫힌 경로열 위에서 적분한 값은, U 밖의 모든 점 둘레에서 감는 수의 합이 0 이면, 뺀 점마다 감는 수와 유수를 곱해 더한 수의 2πi 배이다. 감는 수로 쓴 코시 정리와 코시 적분 공식, 원 위의 유수 정리는 이 정리의 특수한 경우이다. 단순 닫힌 곡선을 반시계 방향으로 한 번 도는 경로열에서는 안쪽의 점의 유수만 더하면 된다.
requires: [set, function, finite-set, mathematical-induction, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, definition-of-pi, complex-finite-sum, complex-plane-as-metric-space, open-set-in-metric-space, adding-or-removing-an-element, continuity-of-complex-operations, complex-derivative, complex-derivative-rules, path-in-the-complex-plane, path-integral, star-shaped-open-set, cauchy-theorem-for-star-shaped-sets, isolated-singularity, principal-part, residue, computing-residues, residue-theorem-on-circles, residue-theorem-for-star-shaped-sets, winding-number-as-integral, homology-form-of-cauchy-theorem, continuous-path, homotopy-invariance-of-path-integrals, simple-closed-curve, jordan-curve-theorem, winding-number-of-a-simple-closed-curve, jordan-curve-examples, winding-number-and-ray-crossings]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Theorem 5.3.2 와 그 증명, Figure 5.1 (p.132)"
    checked: original
    note: "(1)은 Theorem 5.3.2 이다. 출처도 S 를 열린집합 U 의 유한 부분집합으로 두고, U − S 안의 순환 Γ 가 U 에서 homologous to zero 라고 가정한다. 출처의 증명은 특이점마다 작은 원의 경계를 감는 수만큼 Γ 에서 뺀 순환에 코시 정리를 쓴다. 이 항목의 증명은 주요부를 모두 뺀 함수에 코시 정리를 쓰는 것이어서 작은 원을 잡지 않는다. 예시 '두 번 도는 경로와 한 번 도는 경로'는 감는 수가 서로 다른 특이점을 함께 두는 점에서 출처 Figure 5.1(감는 수가 1, 0, 2 인 점)과 같은 상황이다."
  - ref: beck-first-course-complex-analysis
    loc: "Residues 절, Theorem residuethm 의 진술, source/sec_residues.ptx:41–57"
    checked: original
    note: "(3)의 (iii)은 Theorem residuethm 과 결론이 같다. 출처는 영역 G 에서 고립 특이점을 뺀 곳에서 정칙인 f 와, G 에서 0 과 호모토픽하고 특이점을 지나지 않는 'positively oriented, simple, closed, piecewise smooth path' 에 대하여 진술하고, 안쪽의 특이점이 유한 개라는 것도 함께 진술한다. 9장 연습문제에는 원을 따른 적분 여섯을 유수로 계산하는 문제가 있고(source/exercises-chap9.ptx:194–244), 예시 '오각형의 안쪽에 있는 특이점만 센다'는 원 대신 오각형에서 같은 종류의 계산을 한다. 이 항목은 호모토피 조건 대신 곡선과 그 안쪽이 U 에 포함된다고 가정하고, 뺀 점의 집합을 유한집합으로 둔다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수의 유한 합은 [[complex-finite-sum]], 유한집합은 [[finite-set]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\mathbb{C}$의 거리와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 고립 특이점은 [[isolated-singularity|고립 특이점]], 유수 $\operatorname{Res}$와 유한 개의 점을 뺀 집합에서의 유수는 [[residue|유수]]의 것이다. 닫힌 경로열과 원 경로 $\gamma_{a,r}$는 [[path-in-the-complex-plane|경로]]의 것이고, 닫힌 경로열의 유한 열 $\boldsymbol{\Gamma}$와 그 상, 감는 수 $W(\boldsymbol{\Gamma}, a)$, 적분 $\int_{\boldsymbol{\Gamma}} f$는 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 것이다.

아래에서 $U$는 $(\mathbb{C}, d)$의 열린집합이고 $\boldsymbol{\Gamma}$는 닫힌 경로열의 유한 열이며, $\mathbb{C} - U$의 모든 점 $a$는 $\boldsymbol{\Gamma}$의 상에 들지 않고 $W(\boldsymbol{\Gamma}, a) = 0$이라 하자. 다음이 성립한다.

1. (**감는 수로 쓴 유수 정리**) $n$을 $0$ 이상인 정수, $s_1, \dots, s_n$을 $U$의 서로 다른 점이라 하고 $S = \{s_1, \dots, s_n\}$으로 두자($n = 0$이면 $S = \emptyset$). $f : U - S \to \mathbb{C}$가 정칙함수이고 $\boldsymbol{\Gamma}$의 상이 $U - S$의 부분집합이면
   $$
   \begin{aligned}
   &\int_{\boldsymbol{\Gamma}} f \\
   &\; = 2\pi i \sum_{k=1}^{n} W(\boldsymbol{\Gamma}, s_k) \operatorname{Res}(f, s_k)
   \end{aligned}
   $$
   이다.
2. (특수한 경우)
   - (i) $n = 0$이면 (1)은 $\int_{\boldsymbol{\Gamma}} f = 0$, 곧 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (4)이다.
   - (ii) $F : U \to \mathbb{C}$가 정칙함수이고 $z \in U$가 $\boldsymbol{\Gamma}$의 상에 들지 않으면, $\zeta$에서의 값이 $F(\zeta)/(\zeta - z)$인 함수 $f : U - \{z\} \to \mathbb{C}$는 정칙함수이고 $\operatorname{Res}(f, z) = F(z)$이다. 이 $f$와 $S = \{z\}$에 대한 (1)은 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (3)이다.
   - (iii) $a$가 복소수, $r$이 양의 실수이고 $C(a, r) \subseteq U$이면 $\boldsymbol{\Gamma} = ((\gamma_{a,r}))$은 위의 가정을 만족한다. $S$의 점이 모두 $|s_k - a| < r$이면 (1)은 [[residue-theorem-on-circles|원 위의 유수 정리]]의 (1)이다.
   - (iv) $U$가 별 모양 열린집합([[star-shaped-open-set|별 모양 열린집합]])이면 상이 $U$의 부분집합인 모든 $\boldsymbol{\Gamma}$가 위의 가정을 만족한다. $\boldsymbol{\Gamma} = (\Gamma)$이면 (1)은 [[residue-theorem-for-star-shaped-sets|별 모양 열린집합의 유수 정리]]의 등식이다.
3. (**단순 닫힌 곡선의 꼴**) 이 번호에서는 $\boldsymbol{\Gamma}$에 대한 위의 가정을 쓰지 않는다. $\mathcal{J}$를 $\mathbb{C}$의 [[simple-closed-curve|단순 닫힌 곡선]], $\operatorname{ins}(\mathcal{J})$를 그 안쪽([[jordan-curve-theorem|조르당 곡선 정리]]), $\Gamma$를 닫힌 경로열이라 하자. $\Gamma$를 이어 매긴 연속 경로([[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]) 가운데 $\mathcal{J}$를 반시계 방향으로 도는 매개화([[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2))인 것이 있을 때 "$\Gamma$가 $\mathcal{J}$를 **반시계 방향으로 돈다**"고 한다.
   - (i) $\Gamma$가 $\mathcal{J}$를 반시계 방향으로 돌면 $\Gamma$의 상은 $\mathcal{J}$이고, $\operatorname{ins}(\mathcal{J})$의 모든 점 $a$에서 $W(\Gamma, a) = 1$, $\operatorname{outs}(\mathcal{J})$의 모든 점 $a$에서 $W(\Gamma, a) = 0$이다. 따라서 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$이면 $\boldsymbol{\Gamma} = (\Gamma)$는 위의 가정을 만족한다.
   - (ii) $\Gamma$를 이어 매긴 어떤 연속 경로가 $\mathcal{J}$의 매개화이면, $\Gamma$와 $\Gamma$를 뒤집은 경로열 $\Gamma^-$ 가운데 정확히 하나가 $\mathcal{J}$를 반시계 방향으로 돈다.
   - (iii) $U$가 $\mathbb{C}$의 열린집합, $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$, $T$가 $T \cap \mathcal{J} = \emptyset$인 $U$의 유한 부분집합이고 $f : U - T \to \mathbb{C}$가 정칙함수라 하자. $T \cap \operatorname{ins}(\mathcal{J})$의 점을 서로 다르게 늘어놓은 것을 $s_1, \dots, s_n$이라 하면($n = 0$일 수 있다), $\mathcal{J}$를 반시계 방향으로 도는 모든 닫힌 경로열 $\Gamma$에 대하여
     $$
     \int_{\Gamma} f = 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, s_k)
     $$
     이다.
:::

:::english
Complex numbers and $i$ are as in the entry on complex numbers; the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; finite sums of complex numbers, finite sets and $\pi$ as in their entries. The metric of $\mathbb{C}$ and the closed balls $C(a, r)$ are as in the entry on the metric of the complex plane, and open sets are those of $(\mathbb{C}, d)$. Holomorphic functions are as in the entry on the complex derivative, isolated singularities as in their entry, and the residue $\operatorname{Res}$, also for sets with finitely many points removed, as in the entry on residues. Closed chains of paths and the circular path $\gamma_{a,r}$ are as in the entry on paths; finite sequences $\boldsymbol{\Gamma}$ of closed chains, their images, the winding numbers $W(\boldsymbol{\Gamma}, a)$ and the integrals $\int_{\boldsymbol{\Gamma}} f$ as in the entry on Cauchy's theorem in terms of winding numbers.

Below, $U$ is an open set of $(\mathbb{C}, d)$ and $\boldsymbol{\Gamma}$ is a finite sequence of closed chains such that every point $a$ of $\mathbb{C} - U$ is not in the image of $\boldsymbol{\Gamma}$ and satisfies $W(\boldsymbol{\Gamma}, a) = 0$. Then the following hold.

1. (**The residue theorem in terms of winding numbers**) Let $n$ be an integer with $n \ge 0$, let $s_1, \dots, s_n$ be distinct points of $U$, and put $S = \{s_1, \dots, s_n\}$ ($S = \emptyset$ if $n = 0$). If $f : U - S \to \mathbb{C}$ is holomorphic and the image of $\boldsymbol{\Gamma}$ is a subset of $U - S$, then
   $$
   \begin{aligned}
   &\int_{\boldsymbol{\Gamma}} f \\
   &\; = 2\pi i \sum_{k=1}^{n} W(\boldsymbol{\Gamma}, s_k) \operatorname{Res}(f, s_k).
   \end{aligned}
   $$
2. (Special cases)
   - (i) If $n = 0$, then (1) says $\int_{\boldsymbol{\Gamma}} f = 0$, which is (4) of the entry on Cauchy's theorem in terms of winding numbers.
   - (ii) If $F : U \to \mathbb{C}$ is holomorphic and $z \in U$ is not in the image of $\boldsymbol{\Gamma}$, then the function $f : U - \{z\} \to \mathbb{C}$ with value $F(\zeta)/(\zeta - z)$ at $\zeta$ is holomorphic and $\operatorname{Res}(f, z) = F(z)$. For this $f$ and $S = \{z\}$, (1) is (3) of the entry on Cauchy's theorem in terms of winding numbers.
   - (iii) If $a$ is a complex number, $r$ a positive real and $C(a, r) \subseteq U$, then $\boldsymbol{\Gamma} = ((\gamma_{a,r}))$ satisfies the hypothesis above. If all points of $S$ satisfy $|s_k - a| < r$, then (1) is (1) of the entry on the residue theorem on circles.
   - (iv) If $U$ is a star-shaped open set, then every $\boldsymbol{\Gamma}$ whose image is a subset of $U$ satisfies the hypothesis above. If $\boldsymbol{\Gamma} = (\Gamma)$, then (1) is the equality of the entry on the residue theorem for star-shaped open sets.
3. (**The form for simple closed curves**) In this item the hypothesis on $\boldsymbol{\Gamma}$ above is not used. Let $\mathcal{J}$ be a simple closed curve in $\mathbb{C}$, let $\operatorname{ins}(\mathcal{J})$ be its inside (see the Jordan curve theorem), and let $\Gamma$ be a closed chain of paths. We say that $\Gamma$ **traverses $\mathcal{J}$ counterclockwise** if among the continuous paths obtained by concatenating $\Gamma$ (see the entry on homotopy invariance of path integrals) there is a parametrization of $\mathcal{J}$ that traverses $\mathcal{J}$ counterclockwise, as in (2) of the entry on the winding number of a simple closed curve.
   - (i) If $\Gamma$ traverses $\mathcal{J}$ counterclockwise, then the image of $\Gamma$ is $\mathcal{J}$, and $W(\Gamma, a) = 1$ for every point $a$ of $\operatorname{ins}(\mathcal{J})$ and $W(\Gamma, a) = 0$ for every point $a$ of $\operatorname{outs}(\mathcal{J})$. Hence, if $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$, then $\boldsymbol{\Gamma} = (\Gamma)$ satisfies the hypothesis above.
   - (ii) If some continuous path obtained by concatenating $\Gamma$ is a parametrization of $\mathcal{J}$, then exactly one of $\Gamma$ and the reversed chain $\Gamma^-$ traverses $\mathcal{J}$ counterclockwise.
   - (iii) Let $U$ be an open set of $\mathbb{C}$ with $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$, let $T$ be a finite subset of $U$ with $T \cap \mathcal{J} = \emptyset$, and let $f : U - T \to \mathbb{C}$ be holomorphic. If $s_1, \dots, s_n$ is a list of the points of $T \cap \operatorname{ins}(\mathcal{J})$ without repetition ($n = 0$ is allowed), then for every closed chain $\Gamma$ that traverses $\mathcal{J}$ counterclockwise,
     $$
     \int_{\Gamma} f = 2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, s_k).
     $$
:::

## 직관

정칙함수를 닫힌 경로열로 적분할 때 값에 이바지하는 것은 $f$가 정칙이 아닌 점뿐입니다. 특이점 $s$ 가까이에서 $f$를 로랑 전개하면, 닫힌 경로열로 적분해서 살아남는 항은 $(z - s)^{-1}$의 항 하나이고 그 계수가 유수입니다. $1/(z - s)$의 적분은 $s$ 둘레의 감는 수의 $2\pi i$배입니다. 그래서 특이점마다의 몫은 "몇 번 도는가"와 "한 번 돌 때 얼마를 남기는가"의 곱이고, (1)은 그것을 모두 더한 것입니다.

원 위의 유수 정리에서는 원 안의 특이점의 감는 수가 모두 $1$이고 원 밖의 특이점의 감는 수가 모두 $0$이어서 감는 수가 식에 드러나지 않았습니다. 일반의 닫힌 경로열에서는 감는 수가 $2$나 $-1$일 수도 있고, 도는 방향이 서로 달라 지워질 수도 있습니다.

단순 닫힌 곡선을 따라 한 바퀴만 돌면 다시 간단해집니다. 조르당 곡선 정리가 안쪽과 바깥쪽을 정해 주고, 감는 수는 안쪽에서 모두 $1$, 바깥쪽에서 모두 $0$입니다. 그래서 (3)에서는 안쪽의 유수를 더하기만 하면 됩니다. $U$가 $\mathcal{J}$와 안쪽을 모두 포함한다는 조건은 $U$ 밖의 점이 모두 바깥쪽에 놓이게 하여 (1)의 가정을 채웁니다.

증명은 특이점을 없애는 것입니다. $s_1, \dots, s_n$에서의 주요부를 $f$에서 모두 빼면, 남은 함수의 특이점은 채울 수 있는 것뿐이어서 $U$ 전체의 정칙함수가 됩니다. 이 함수의 적분이 $0$이라는 데에 $U$ 밖의 점에 대한 가정이 쓰입니다. 주요부는 그 특이점 하나만 빼면 어디서나 정칙이므로 적분을 그 자리에서 셈할 수 있습니다.

## 증명

:::idea
$P_k$를 $f$의 $s_k$에서의 주요부라 하고 $f - (P_1 + \dots + P_n)$이 $U$ 위의 정칙함수 $F$로 채워짐을 보인다. $\int_{\boldsymbol{\Gamma}} F = 0$은 감는 수로 쓴 코시 정리이고, $\int_{\boldsymbol{\Gamma}} P_k$는 유수와 감는 수의 곱의 $2\pi i$배이다.
:::

:::hint
$s_1$에서의 주요부 $P_1$은 $s_2$에서 어떤 함수인가? 그것이 $s_2$에서의 특이점에 영향을 주는가?
:::

:::proof
**(1).** $n = 0$이면 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (4)이다. $n \ge 1$이라 하자. $1 \le k \le n$인 $k$마다 $U_k = U - (S - \{s_k\})$로 두면, [[isolated-singularity|고립 특이점]]의 (6)에 의해 $U_k$는 $s_k$를 원소로 갖는 열린집합이고 $U_k - \{s_k\} = U - S$이며 $s_k$는 $f$의 고립 특이점이다. $f$의 $s_k$에서의 주요부를 $P_k : \mathbb{C} - \{s_k\} \to \mathbb{C}$라 하자([[principal-part|주요부]]). $P_k$는 정칙함수이다(같은 항목의 (1)).

$z \in U - S$에서
$$
q(z) = f(z) - \sum_{j=1}^{n} P_j(z)
$$
로 $q : U - S \to \mathbb{C}$를 정하면 $q$는 정칙함수이다. $k$를 고정하자. [[principal-part|주요부]]의 (3)에 의해 $s_k$는 $U_k - \{s_k\}$ 위의 함수 $f - P_k$의 제거가능 특이점이다. $j \ne k$이면 $P_j$는 $U_k - \{s_j\} = U_k$에서 정칙이므로($s_j \notin U_k$), [[isolated-singularity|고립 특이점]]의 (4)의 (i)에 의해 $s_k$는 $P_j$를 $U_k - \{s_k\}$로 제한한 함수의 제거가능 특이점이다. 같은 항목의 (4)의 (ii)를 되풀이해 쓰면 $s_k$는 $q$의 제거가능 특이점이다. $q$를 $s_k$에서 채운 함수를 $F_k : U_k \to \mathbb{C}$라 하자. $F_k$는 정칙함수이다.

$z \in U - S$이면 $F(z) = q(z)$, $1 \le k \le n$이면 $F(s_k) = F_k(s_k)$로 $F : U \to \mathbb{C}$를 정한다. $U$는 열린집합 $U_1, \dots, U_n$의 합집합이고 $U_k$에서 $F = F_k$이므로, [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $F$는 $U$의 모든 점에서 복소 미분가능하다. 곧 $F$는 정칙함수이다.

[[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (4)에 의해 $\int_{\boldsymbol{\Gamma}} F = 0$이다. $\boldsymbol{\Gamma}$의 상은 $U - S$의 부분집합이고 거기에서 $f = F + \sum_{k=1}^{n} P_k$이므로, [[path-integral|경로 적분]]의 (1)에 의해
$$
\int_{\boldsymbol{\Gamma}} f = \sum_{k=1}^{n} \int_{\boldsymbol{\Gamma}} P_k
$$
이다. $\boldsymbol{\Gamma} = (\Gamma_1, \dots, \Gamma_m)$의 상은 $s_k$를 원소로 갖지 않으므로, [[principal-part|주요부]]의 (4)를 각 $\Gamma_j$에 써서 더하고 유수의 정의와 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1)의 (i)을 쓰면
$$
\begin{aligned}
\int_{\boldsymbol{\Gamma}} P_k &= \operatorname{Res}(f, s_k) \int_{\boldsymbol{\Gamma}} \frac{1}{z - s_k}\,dz \\
&= 2\pi i\, W(\boldsymbol{\Gamma}, s_k)\, \operatorname{Res}(f, s_k)
\end{aligned}
$$
이다. $k$에 대해 더하면 (1)이다.

**(2).** (i)은 (1)에서 $n = 0$으로 둔 것이다. (ii)에서 $f$는 정칙함수의 몫이므로 정칙이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). [[computing-residues|유수의 계산]]의 (1)에 의해 $\operatorname{Res}(f, z) = F(z)$이다. 따라서 (1)은
$$
\int_{\boldsymbol{\Gamma}} \frac{F(\zeta)}{\zeta - z}\,d\zeta = 2\pi i\, W(\boldsymbol{\Gamma}, z)\, F(z)
$$
이다. (iii)에서 $b \in \mathbb{C} - U$이면 $b \notin C(a, r)$, 곧 $|b - a| > r$이므로 $b$는 $\gamma_{a,r}$의 상에 들지 않는다. [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1)의 (ii)와 [[winding-number-as-integral|감는 수와 경로 적분]]의 (3)에 의해 $W(\boldsymbol{\Gamma}, b) = 0$이고, $|s_k - a| < r$이면 $W(\boldsymbol{\Gamma}, s_k) = 1$이다. 따라서 (1)의 오른쪽은 $2\pi i \sum_{k=1}^{n} \operatorname{Res}(f, s_k)$이다.

(iv)에서 $b \in \mathbb{C} - U$이면 $z$에서의 값이 $1/(z - b)$인 함수는 $U$에서 정칙이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (3)에 의해 $\boldsymbol{\Gamma}$의 각 경로열 위의 적분이 $0$이고, [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1)의 (i)에 의해 $W(\boldsymbol{\Gamma}, b) = 0$이다. $\boldsymbol{\Gamma} = (\Gamma)$이면 같은 식에 의해 $2\pi i\, W(\boldsymbol{\Gamma}, s_k) = \int_\Gamma (z - s_k)^{-1}\,dz$이므로 (1)은 인용한 정리의 등식이다.

**(3).** (i) $\Gamma$를 이어 매긴 연속 경로 $\eta$가 $\mathcal{J}$를 반시계 방향으로 도는 매개화라 하자. [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]의 (1)의 (ii)에 의해 $\Gamma$의 상은 $\eta$의 상 $\mathcal{J}$이다. $a \notin \mathcal{J}$이면 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]에서 정한 대로 $W(\Gamma, a) = W(\eta, a)$이고, 이것은 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2)와 (1)에 의해 $a \in \operatorname{ins}(\mathcal{J})$이면 $1$, $a \in \operatorname{outs}(\mathcal{J})$이면 $0$이다. $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$이면 [[jordan-curve-theorem|조르당 곡선 정리]]의 (1)에 의해 $\mathbb{C} - U \subseteq \operatorname{outs}(\mathcal{J})$이므로 $\mathbb{C} - U$의 모든 점 $a$는 $\Gamma$의 상에 들지 않고 $W(\Gamma, a) = 0$이다.

(ii) $\eta$가 $\Gamma$를 이어 매긴 연속 경로이고 $\mathcal{J}$의 매개화라 하자. $\eta$의 나눔점이 $t_0, \dots, t_k$이면 거꾸로 가는 연속 경로 $\eta^-$는 $1 - t_k, \dots, 1 - t_0$을 나눔점으로 하여 $\Gamma^-$를 이어 매긴 연속 경로이다. [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2)에 의해 $\eta$나 $\eta^-$가 $\mathcal{J}$를 반시계 방향으로 도는 매개화이므로, $\Gamma$와 $\Gamma^-$ 가운데 적어도 하나가 $\mathcal{J}$를 반시계 방향으로 돈다. 둘 다 그렇다면 $\operatorname{ins}(\mathcal{J})$의 점 $a$에서 (i)에 의해 $W(\Gamma, a) = W(\Gamma^-, a) = 1$인데, [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (2)의 (iii)에 의해 $W(\Gamma^-, a) = -W(\Gamma, a)$이므로 모순이다.

(iii) (i)에 의해 $\boldsymbol{\Gamma} = (\Gamma)$는 $U$에 대하여 위의 가정을 만족하고, 그 상 $\mathcal{J}$는 $U - T$의 부분집합이다. $T$의 점을 모두 늘어놓아 (1)을 쓴다. $T \cap \mathcal{J} = \emptyset$이므로 $T$의 점은 $\operatorname{ins}(\mathcal{J})$나 $\operatorname{outs}(\mathcal{J})$에 들고, (i)에 의해 앞의 점의 항은 $\operatorname{Res}(f, s_k)$, 뒤의 점의 항은 $0$이다.
:::

## 예시와 반례

:::example[두 번 도는 경로와 한 번 도는 경로]
$U = \mathbb{C}$, $S = \{0, 2\}$, $f(z) = \dfrac{1}{z(z - 2)}$로 둡시다. $z \ne 0, 2$이면
$$
f(z) = \frac12 \left( \frac{1}{z - 2} - \frac{1}{z} \right)
$$
이므로 $\operatorname{Res}(f, 0) = -\frac12$, $\operatorname{Res}(f, 2) = \frac12$입니다. $\boldsymbol{\Gamma} = ((\gamma_{0,1}), (\gamma_{0,3}))$이라 하면 $W(\boldsymbol{\Gamma}, 0) = 2$이고 $W(\boldsymbol{\Gamma}, 2) = 1$입니다. $\mathbb{C} - U = \emptyset$이므로 가정은 저절로 성립하고, (1)에 의해
$$
\begin{aligned}
\int_{\boldsymbol{\Gamma}} f &= 2\pi i \left( 2 \cdot \left(-\frac12\right) + 1 \cdot \frac12 \right) \\
&= -\pi i
\end{aligned}
$$
입니다. $\gamma_{0,3}$ 하나만으로 적분하면 두 유수가 지워져 $0$이고, $\gamma_{0,1}$ 하나만으로 적분하면 $-\pi i$입니다. 둘을 더한 값이 위의 값과 같습니다.
:::

:::example[$1$을 거꾸로 도는 8자 꼴의 경로열]
$\Gamma = (\gamma_{-1,1},\ \delta)$를 봅시다. $\gamma_{-1,1}$은 중심이 $-1$이고 반지름이 $1$인 원 경로이고, $\delta : [0, 2\pi] \to \mathbb{C}$는 $\delta(t) = 1 - \exp(-it)$입니다. 두 경로의 시작점과 끝점은 모두 $0$이므로 $\Gamma$는 닫힌 경로열입니다. $\delta$는 중심이 $1$이고 반지름이 $1$인 원을 시계 방향으로 돕니다. $\gamma_{-1,1}$ 위에서 $1/(z - 1)$의 적분은 $0$이고, $\delta$ 위에서는
$$
\begin{aligned}
\int_\delta \frac{1}{z - 1}\,dz &= \int_0^{2\pi} \frac{i\exp(-it)}{-\exp(-it)}\,dt \\
&= -2\pi i
\end{aligned}
$$
입니다. 그래서 $W(\Gamma, 1) = -1$입니다. $-1$은 첫째 원의 중심이고 둘째 원의 바깥에 있으므로 $W(\Gamma, -1) = 1 + 0 = 1$입니다.

$f(z) = \dfrac{1}{z^2 - 1}$은 $\mathbb{C} - \{1, -1\}$에서 정칙이고 $\operatorname{Res}(f, 1) = \frac12$, $\operatorname{Res}(f, -1) = -\frac12$입니다. (1)에 의해
$$
\begin{aligned}
\int_\Gamma f &= 2\pi i \left( (-1) \cdot \frac12 + 1 \cdot \left(-\frac12\right) \right) \\
&= -2\pi i
\end{aligned}
$$
입니다. 두 특이점을 같은 방향으로 한 번씩 도는 원 $\gamma_{0,2}$에서는 유수의 합이 $0$이어서 적분이 $0$입니다. 도는 방향이 달라 여기서는 지워지지 않습니다.
:::

:::example[오각형의 안쪽에 있는 특이점만 센다]
차례로 $0$, $4$, $4 + 3i$, $2 + i$, $3i$를 잇고 $0$으로 돌아오는 다섯 선분 경로의 열을 $\Gamma$, 그 상을 $\mathcal{J}$라 합시다. 이 오각형은 $2 + i$에서 안으로 꺾여 있습니다. [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (3)에 의해 $\mathcal{J}$는 단순 닫힌 곡선이고, 안쪽은 $0 < \operatorname{Re} z < 4$, $0 < \operatorname{Im} z < 1 + |\operatorname{Re} z - 2|$인 점 $z$ 전체입니다. 아래쪽 변의 점 $2$는 $\Gamma$를 이어 매긴 연속 경로가 한 번만 지나고, 그때의 진행 방향은 $1$입니다. 그래서 [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (2)의 (iii)에 의해 작은 $s > 0$에서 $W(\Gamma, 2 + is) = W(\Gamma, 2 - is) + 1$입니다. $2 - is$는 바깥쪽에 있어 감는 수가 $0$이므로 안쪽의 점 $2 + is$의 감는 수는 $1$이고, $\Gamma$는 $\mathcal{J}$를 반시계 방향으로 돕니다.

$f(z) = \dfrac{1}{(z - 1 - i)(z - 2 - 2i)}$의 특이점 가운데 $1 + i$는 $1 < 1 + 1$이므로 안쪽에 있고, $2 + 2i$는 $2 > 1 + 0$이므로 바깥쪽에 있습니다. (3)의 (iii)에 의해
$$
\begin{aligned}
\int_\Gamma f &= 2\pi i \operatorname{Res}(f, 1 + i) \\
&= \frac{2\pi i}{-1 - i} = -\pi - \pi i
\end{aligned}
$$
입니다. $2 + 2i$는 네 점 $0$, $4$, $4 + 3i$, $3i$를 꼭짓점으로 하는 직사각형 안에는 있지만 오각형의 안쪽에는 없습니다.
:::

:::counterexample[$U$ 밖의 점을 도는 원환 속의 원]
$U = \mathbb{C} - \{0\}$, $S = \{2\}$, $f(z) = \dfrac{1}{z(z - 2)}$, $\boldsymbol{\Gamma} = ((\gamma_{0,1}))$로 둡시다. $f$는 $U - S$에서 정칙이고 $\boldsymbol{\Gamma}$의 상은 $U - S$의 부분집합이며 $W(\boldsymbol{\Gamma}, 2) = 0$입니다. (1)의 오른쪽은 $0$인데 왼쪽은 $-\pi i$입니다. $U$ 밖의 점 $0$ 둘레의 감는 수가 $1$이어서 가정이 깨졌기 때문입니다. $0$도 특이점으로 세어 $U = \mathbb{C}$, $S = \{0, 2\}$로 잡으면 (1)이 맞는 값을 줍니다.
:::

## 확인 질문

:::check[$W(\boldsymbol{\Gamma}, s_k) = 0$인 $s_k$를 $S$에서 빼도 되는가?]
합에서 그 항은 $0$이므로 값은 달라지지 않습니다. 하지만 $s_k$를 $S$에서 빼고 $U$를 그대로 두면 $f$가 $U - S$ 전체에서 정해지지 않아 (1)의 가정을 쓸 수 없습니다. 그 대신 $U$에서도 $s_k$를 빼면 됩니다. $U - \{s_k\}$는 열린집합이고, 그 밖의 점은 $\mathbb{C} - U$의 점과 $s_k$뿐이어서 감는 수가 모두 $0$이므로 (1)을 쓸 수 있습니다.
:::

:::check[유수가 모두 $0$이면 적분은 늘 $0$인가?]
가정을 만족하는 $\boldsymbol{\Gamma}$에서는 그렇습니다. (1)의 오른쪽의 항이 모두 $0$이기 때문입니다. 특이점이 채울 수 있는 것이 아니어도 됩니다. 예를 들어 $f(z) = 1/z^2$은 $0$에서 극을 갖지만 $\operatorname{Res}(f, 0) = 0$이고, 상이 $0$을 원소로 갖지 않는 모든 $\boldsymbol{\Gamma}$에서 적분이 $0$입니다.
:::
