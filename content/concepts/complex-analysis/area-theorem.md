---
title: 면적 정리
title_en: Area Theorem
aliases: [넓이 정리, 그론월의 면적 정리, area theorem, Gronwall area theorem]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "단위 원판에서 중심을 뺀 곳의 단사인 정칙함수가 중심에서 1/z 로 시작하면, 나머지 계수 b₁, b₂, … 는 Σ n|bₙ|² ≤ 1 을 만족한다. 고리의 상이 넓이를 아는 타원 모양의 영역 안에 갇힌다는 것을 루셰 정리로 보이고 두 넓이를 견주어 증명한다."
requires: [biholomorphic-function, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-derivative, holomorphic-functions-have-power-series, series-and-partial-sums, sum-of-a-series, finite-sum-of-reals, square-root-exists, riemann-removable-singularity-theorem, compact-subsets-of-complex-plane, plane-and-complex-plane, injective-iff-surjective-equal-dimension, complex-triangle-inequality, rouche-theorem, number-of-zeros-in-a-disk, area-of-a-holomorphic-image, comparison-test, complex-derivative-rules, taylor-coefficients-of-complex-power-series, elementary-biholomorphic-maps, injective-holomorphic-function]
proof: full
sources:
  - ref: fornaess-complex-dynamics
    loc: "Theorem 3.13 (Area theorem) 과 증명 (p.32–33)"
    checked: original
    note: "출처는 이 항목처럼 원판 안에서 1/z 로 시작하는 단엽함수로 진술하고, 합을 n = 0 부터 적는다(n = 0 의 항은 0 이다). 증명은 g({|z| < r}) 의 여집합의 넓이를 스토크스 정리로 셈해 0 이상이라는 데서 끝낸다. 이 항목은 여집합의 넓이를 쓰지 않고, 고리의 상을 타원 모양의 영역 안에 가두어 두 넓이를 견준다."
  - ref: qu-univalent-functions
    loc: "1.2 절의 끝, 클래스 Σ 의 정의 (p.11); 1.3 절, Theorem 1.3.1 (the Area Theorem) (p.11–13), Proposition 1.3.2 와 Lemma 1.3.3 (p.13–16), Corollary 1.3.5 (p.17–18)"
    checked: original
    note: "출처는 {z : |z| > 1} 위에서 z + b₀ + b₁z⁻¹ + … 꼴인 단엽함수로 진술한다. 이 항목의 (4)가 그 꼴이다. 증명은 원의 상이 단순 닫힌 곡선이라는 것과 그린 정리를 쓰고, 빠진 값의 집합이 그 안쪽에 든다는 것을 뒤에서 따로 논한다. 이 항목의 (2), (3)은 Corollary 1.3.5 의 (i), (ii)이다. 그 (iii)은 |b₁| = 1 인 함수의 상이 길이 4 인 선분의 여집합이라는 것으로, 확인 질문 '$|b_1| = 1$일 때 상에서 빠진 집합은 어떤 모양입니까? $g(z) = 1/z + b_1z$로 생각해 보십시오.'의 답이다."
  - ref: lebl-guide-complex-analysis
    loc: "2.2.3 소절, Exercise 2.2.17, p.37"
    checked: original
    note: "z + 1/z 이 𝔻∖{0} 과 단위원의 바깥을 각각 ℂ∖[−2, 2] 로 쌍정칙으로 보낸다는 것을 보이는 연습문제이다. 예 '$1/z + z$'의 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 중심이 $0$인 멱급수 전개의 계수는 [[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (1)의 것이다. 급수의 수렴과 합은 [[series-and-partial-sums]]과 [[sum-of-a-series]], 유한 합은 [[finite-sum-of-reals]], 제곱근은 [[square-root-exists]]의 것이다.

$h : \mathbb{D} \to \mathbb{C}$를 정칙함수, $(b_n)_{n \ge 0}$을 $h$의 중심이 $0$인 멱급수 전개의 계수라 하자. $z$에서의 값이
$$
g(z) = \frac1z + h(z) = \frac1z + \sum_{n=0}^{\infty} b_nz^n
$$
인 함수 $g : \mathbb{D} - \{0\} \to \mathbb{C}$가 **단사**라고 하자. 다음이 성립한다.

1. (**면적 정리**, area theorem) $n$번째 항이 $n|b_n|^2$인 급수($n \ge 1$)는 수렴하고
   $$
   \sum_{n=1}^{\infty} n|b_n|^2 \le 1
   $$
   이다.
2. (계수마다의 어림) 모든 자연수 $n$에서 $|b_n| \le \dfrac{1}{\sqrt n}$이다. 특히 $|b_1| \le 1$이다.
3. (**$|b_1| = 1$인 경우**) $|b_1| = 1$이면 $\mathbb{D} - \{0\}$의 모든 $z$에서 $g(z) = \dfrac1z + b_0 + b_1z$이다. 거꾸로 $\beta_0$, $\beta_1$이 복소수이고 $|\beta_1| \le 1$이면, $z$에서의 값이 $\dfrac1z + \beta_0 + \beta_1z$인 함수 $\mathbb{D} - \{0\} \to \mathbb{C}$는 단사이다.
4. (**원판 바깥의 함수로 적기**) $\Delta = \{\zeta \in \mathbb{C} : 1 < |\zeta|\}$라 하고, $\Gamma : \Delta \to \mathbb{C}$를 단사인 정칙함수라 하자($\Delta$, $\Gamma$는 이 번호 안의 이름이다). 어떤 실수 $M$이 있어 $2 \le |\zeta|$인 모든 $\zeta$에서 $|\Gamma(\zeta) - \zeta| \le M$이라 하자. 그러면 복소수열 $(b_n)_{n \ge 0}$이 하나 있어 $\Delta$의 모든 $\zeta$에서
   $$
   \Gamma(\zeta) = \zeta + b_0 + \sum_{n=1}^{\infty} b_n\zeta^{-n}
   $$
   이고 $\sum_{n=1}^{\infty} n|b_n|^2 \le 1$이다.
:::

:::english
Let $h : \mathbb{D} \to \mathbb{C}$ be holomorphic with power series coefficients $(b_n)_{n \ge 0}$ at $0$, and suppose that $g(z) = 1/z + h(z)$ is **injective** on $\mathbb{D} - \{0\}$.

1. (**Area theorem**) The series $\sum_{n \ge 1} n|b_n|^2$ converges and its sum is at most $1$.
2. $|b_n| \le 1/\sqrt n$ for every $n \ge 1$; in particular $|b_1| \le 1$.
3. If $|b_1| = 1$, then $g(z) = 1/z + b_0 + b_1z$ on $\mathbb{D} - \{0\}$. Conversely, $1/z + \beta_0 + \beta_1z$ is injective on $\mathbb{D} - \{0\}$ whenever $|\beta_1| \le 1$.
4. Let $\Delta = \{\zeta \in \mathbb{C} : |\zeta| > 1\}$ and let $\Gamma : \Delta \to \mathbb{C}$ be holomorphic and injective, with $|\Gamma(\zeta) - \zeta| \le M$ for all $|\zeta| \ge 2$ and some real $M$. Then there is exactly one sequence $(b_n)_{n \ge 0}$ with $\Gamma(\zeta) = \zeta + b_0 + \sum_{n \ge 1} b_n\zeta^{-n}$ on $\Delta$, and $\sum_{n \ge 1} n|b_n|^2 \le 1$.
:::

## 직관

$1/z$는 중심을 뺀 원판을 단위원의 바깥으로 보냅니다. 여기에 $b_1z + b_2z^2 + \cdots$를 더하면 상이 조금씩 흔들립니다. 함수가 여전히 단사이려면 얼마나 흔들 수 있을까요? 정리의 답은 넓이로 정해지는 한도입니다.

작은 $s$와 $1$에 가까운 $r$을 잡고 고리 $s \le |z| \le r$의 상을 봅시다. 안쪽 원 $|z| = s$는 $1/z$ 때문에 멀리 도는 커다란 곡선으로 가고, 고리의 나머지 점들은 그 곡선의 안쪽으로 갑니다. 그래서 상 전체의 넓이는 그 곡선이 둘러싼 넓이를 넘지 못합니다. 그런데 고리의 상의 넓이는 계수로 셀 수 있습니다. 계수 $b_n$이 크면 상이 차지하는 넓이가 커져 안에 다 들어갈 수 없습니다.

"둘러싼 넓이"라는 말은 그림으로는 분명해도 증명에 쓰려면 따로 뜻을 정해야 합니다. 이 증명은 그 말을 쓰지 않습니다. 대신 $|z| = s$ 위에서 $1/z + b_1z$가 $1/z$에 덧셈과 실수배를 지키는 함수 $\theta_s$를 쓴 값과 같다는 것을 이용해, 넓이를 정확히 아는 타원 모양의 집합 $\theta_s(C(0, M_s))$를 놓습니다. 그 바깥의 값은 모두 $|z| < s$에서 이미 나온다는 것을 루셰 정리로 보이면, 단사이므로 고리의 상은 그 안에 갇힙니다.

원판 $C(0, M)$ 대신 타원 모양을 쓰는 까닭은 정밀도에 있습니다. 두 넓이는 모두 $\pi/s^2$쯤으로 커지고 비교에서 필요한 것은 그 차이입니다. $b_1z$를 무시하고 원판으로 가두면 차이에 $2\pi|b_1|$쯤이 더 남아 원하는 부등식이 나오지 않습니다.

## 증명

:::idea
$b_0 = 0$으로 옮긴다. $|z| = s$에서 $1/z + b_1z = \theta_s(1/z)$이고 덧셈과 실수배를 지키는 함수 $\theta_s$를 쓰면, 고리의 상은 $\theta_s$가 반지름이 $1/s + 2Cs^2$인 원판을 보낸 상에 포함된다. 이 집합의 넓이는 $\pi(s^{-2} + 4Cs + 4C^2s^4)$ 이하이고, 고리의 상의 넓이는 $\pi(s^{-2} - r^{-2})$와 계수의 합을 더한 것 이상이다. $s^{-2}$이 지워지므로 $s$를 $0$으로 보낼 수 있다.
:::

:::hint
$|z| = s$이면 $1/z$의 켤레는 $z/s^2$이다. 그러므로 $b_1z$는 $b_1s^2$에 $1/z$의 켤레를 곱한 것이다.
:::

:::hint
$g(z) = w$를 $|z| < s$에서 풀 때, $zg(z) - wz$와 $-wz$에 루셰 정리의 대칭판을 쓴다. 등호가 문제가 되는 것은 $g(z)$가 $w$의 $1$ 이상인 실수배일 때뿐이다.
:::

:::proof
**(가) 준비.** $g - b_0$도 단사이고 $n \ge 1$인 계수는 그대로이므로 (1)의 증명에서는 $b_0 = 0$이라 해도 된다. $\beta = b_1$로 두자. $h(0) = 0$이고 $h'(0) = \beta$이므로, [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)를 두 번 쓰면 $\mathbb{D}$의 모든 $z$에서
$$
h(z) = \beta z + z^2k(z)
$$
인 정칙함수 $k : \mathbb{D} \to \mathbb{C}$가 있다. $C(0, 1/2)$는 콤팩트이고 $k$는 연속이므로([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2), (4)) $|z| \le 1/2$에서 $|k(z)| \le C$인 실수 $C \ge 0$이 있다.

$s$를 $0 < s \le 1/2$이고 $|\beta|s^2 \le 1/2$인 실수라 하고, 복소수 $w$에서의 값이
$$
\theta_s(w) = w + \beta s^2\overline{w}
$$
인 함수 $\theta_s : \mathbb{C} \to \mathbb{C}$를 생각하자. $\theta_s(w + w') = \theta_s(w) + \theta_s(w')$이고, 실수 $\mu$에 대하여 $\theta_s(\mu w) = \mu\theta_s(w)$이다. 또
$$
|\theta_s(w)| \ge |w| - |\beta|s^2|w| \ge \tfrac12|w|
$$
이므로 $\theta_s$는 단사이다. $\varpi : \mathbb{R}^2 \to \mathbb{C}$를 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 사상이라 하면 $\varpi^{-1} \circ \theta_s \circ \varpi$는 $\mathbb{R}^2$에서 자신으로 가는 단사인 선형사상이므로 [[injective-iff-surjective-equal-dimension]]에 의해 전단사이다. 따라서 $\theta_s$는 전단사이고, 역함수 $\theta_s^{-1}$도 합과 실수배를 보존하며 $|\theta_s^{-1}(w)| \le 2|w|$이다.

$|z| = s$이면 $1/z$의 켤레는 $z/s^2$이므로 $\theta_s(1/z) = 1/z + \beta z$이다. 그러므로 $|z| = s$에서 $g(z) = \theta_s(1/z) + z^2k(z)$이고
$$
\begin{aligned}
|\theta_s^{-1}(g(z))| &= \bigl|1/z + \theta_s^{-1}(z^2k(z))\bigr| \\
&\le \frac1s + 2Cs^2
\end{aligned}
$$
이다. $M_s = \dfrac1s + 2Cs^2$으로 두자.

**(나) 바깥의 값은 $|z| < s$에서 나온다.** 복소수 $w$가 $|\theta_s^{-1}(w)| > M_s$를 만족하면 $0 < |z| < s$이고 $g(z) = w$인 $z$가 있음을 보이자. $M_s > 0$이므로 $w \ne 0$이다. $\mathbb{D}$의 $z$에서의 값이
$$
\begin{aligned}
A(z) &= 1 + zh(z) - wz, \\
B(z) &= -wz
\end{aligned}
$$
인 정칙함수 $A$, $B : \mathbb{D} \to \mathbb{C}$를 생각하자. $z \ne 0$이면 $A(z) = z(g(z) - w)$이다. $|z| = s$인 $z$에서
$$
\begin{aligned}
|A(z) - B(z)| &= s|g(z)|, \\
|A(z)| + |B(z)| &= s|g(z) - w| \\
&\quad + s|w|
\end{aligned}
$$
이므로 $|A(z) - B(z)| \le |A(z)| + |B(z)|$이다. 등호가 성립한다고 하자. 그러면 $|(g(z) - w) + w| = |g(z) - w| + |w|$이고 $w \ne 0$이므로, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (3)에 의해 $g(z) - w = \mu w$인 $0$ 이상의 실수 $\mu$가 있다. 이때 $g(z) = (1 + \mu)w$이고
$$
\begin{aligned}
|\theta_s^{-1}(g(z))| &= (1 + \mu)|\theta_s^{-1}(w)| \\
&> M_s
\end{aligned}
$$
가 되어 (가)와 어긋난다. 따라서 $|z| = s$인 모든 $z$에서 $|A(z) - B(z)| < |A(z)| + |B(z)|$이다.

[[rouche-theorem|루셰 정리]]의 (1)에 의해 $N(A; 0, s) = N(B; 0, s)$이다. $B$의 영점은 $0$ 하나이고 중복도가 $1$이므로 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (1)에 의해 이 수는 $1$이다. 같은 항목의 (2)에 의해 $A(z) = 0$이고 $|z| < s$인 $z$가 있다. $A(0) = 1$이므로 $z \ne 0$이고, 따라서 $g(z) = w$이다.

**(다) 고리의 상을 가두기.** $s < r < 1$이라 하고 $s \le |z| \le r$인 $z$를 잡자. $|\theta_s^{-1}(g(z))| > M_s$라면 (나)에 의해 $0 < |z'| < s$이고 $g(z') = g(z)$인 $z'$이 있는데, $z' \ne z$이므로 $g$가 단사라는 것과 어긋난다. 따라서 $|\theta_s^{-1}(g(z))| \le M_s$, 곧 $g(z) \in \theta_s(C(0, M_s))$이다. 고리 $K = \{z \in \mathbb{C} : s \le |z| \le r\}$에 대하여
$$
g(K) \subseteq \theta_s(C(0, M_s))
$$
이다.

**(라) 두 넓이.** [[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]의 넓이 $\mathsf{a}$를 쓴다. 그 항목의 (1)의 (ii)와 (iii)에 의해 오른쪽 집합의 넓이는
$$
\begin{aligned}
&(1 - |\beta|^2s^4)\,\pi M_s^2 \\
&\le \pi M_s^2 \\
&= \pi(s^{-2} + 4Cs + 4C^2s^4)
\end{aligned}
$$
이다. 그 항목의 (5)를 $p = 0$, $R = 1$, $\lambda = 1$로 쓰면 $\mathsf{a}(g(K))$가 있고, 모든 자연수 $N$에서
$$
\begin{aligned}
\mathsf{a}(g(K)) &\ge \pi(s^{-2} - r^{-2}) \\
&\quad + \pi\sum_{n=1}^{N} n|b_n|^2(r^{2n} - s^{2n})
\end{aligned}
$$
이다. (다)와 그 항목의 (1)의 (i)에 의해 두 수를 견주고 $\pi$로 나누어 정리하면 $s^{-2}$이 지워지고
$$
\begin{aligned}
&\sum_{n=1}^{N} n|b_n|^2r^{2n} \\
&\quad \le r^{-2} + 4Cs + 4C^2s^4 \\
&\qquad + \sum_{n=1}^{N} n|b_n|^2s^{2n}
\end{aligned}
$$
이다. $N$과 $r$을 고정하면 이 부등식은 충분히 작은 모든 양수 $s$에서 성립하고, $C$는 $s$에 따르지 않는다. $s$를 $0$으로 보내면
$$
\sum_{n=1}^{N} n|b_n|^2r^{2n} \le r^{-2}
$$
이다. 이것이 $0 < r < 1$인 모든 $r$에서 성립한다($s < r$인 작은 $s$는 언제나 있다). 양쪽은 $r > 0$에서 연속이므로 $r$을 $1$로 보내면 $\sum_{n=1}^{N} n|b_n|^2 \le 1$이다. $N$은 아무 자연수이고 항은 $0$ 이상이므로 [[comparison-test|비교 판정법]]의 (1)에 의해 (1)이 성립한다.

**(2).** (1)에 의해 $n|b_n|^2 \le 1$이다.

**(3).** $|b_1| = 1$이면 (1)에 의해 $n \ge 2$에서 $n|b_n|^2 = 0$, 곧 $b_n = 0$이다. 따라서 $h(z) = b_0 + b_1z$이다. 거꾸로 $|\beta_1| \le 1$이고 $z$, $w \in \mathbb{D} - \{0\}$에서 $1/z + \beta_0 + \beta_1z = 1/w + \beta_0 + \beta_1w$라 하자. 그러면
$$
(z - w)\left(\beta_1 - \frac{1}{zw}\right) = 0
$$
인데 $\left|\dfrac{1}{zw}\right| > 1 \ge |\beta_1|$이므로 $z = w$이다.

**(4).** $z \in \mathbb{D} - \{0\}$에서의 값이 $g(z) = \Gamma(1/z)$인 함수 $g$는 단사이고 [[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)에 의해 정칙함수이다. $0 < |z| \le 1/2$이면 $2 \le |1/z|$이므로 $|g(z) - 1/z| \le M$이다. 리만 제거가능 특이점 정리의 (1)에 의해, $\mathbb{D} - \{0\}$에서 $g(z) - 1/z$와 같은 정칙함수 $h : \mathbb{D} \to \mathbb{C}$가 있다. $(b_n)$을 $h$의 멱급수 전개의 계수로 두고 $z = 1/\zeta$를 넣으면 진술의 식을 얻고, (1)에 의해 $\sum_{n=1}^{\infty} n|b_n|^2 \le 1$이다. 그런 열이 하나뿐이라는 것은, 진술의 식이 $0 < |z| < 1$에서 $\sum_{n=0}^{\infty} b_nz^n = h(z)$라는 말이고 $z = 0$에서 두 쪽이 연속이므로 $\mathbb{D}$ 전체에서 성립한다는 것과, 멱급수의 계수의 유일성([[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii))에서 따른다.
:::

## 예시와 반례

:::example[$1/z + z$]
(3)에 의해 단사이고 $b_1 = 1$이므로 (1)의 합은 정확히 $1$입니다. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (4)의 (ii)에 의해 상은 $\mathbb{C}$에서 $-2$와 $2$를 잇는 선분을 뺀 집합입니다. 빠진 집합의 넓이가 $0$입니다.
:::

:::example[$1/z + z^2/2$]
$b_2 = 1/2$이고 (1)의 합은 $2 \cdot (1/2)^2 = 1/2$입니다. 이 함수는 단사입니다. $1/z + z^2/2 = 1/w + w^2/2$이면 $(z - w)\bigl((z + w)/2 - 1/(zw)\bigr) = 0$인데, $z$, $w \in \mathbb{D} - \{0\}$이면 $|z + w|/2 < 1 < 1/|zw|$이기 때문입니다.
:::

:::counterexample[계수가 너무 큰 $1/z + 4z$]
$b_1 = 4$이므로 (1)에 의해 단사일 수 없습니다. 실제로 $g(z) = g(w)$인 것은 $z = w$이거나 $zw = 1/4$일 때이고, $g(1/3) = g(3/4) = 13/3$입니다.
:::

:::counterexample[합이 1 이하이지만 단사가 아닌 $1/z + z^2/\sqrt2$]
$b_2 = 1/\sqrt2$이고 (1)의 합은 정확히 $1$이지만 이 함수는 단사가 아닙니다. 도함수 $-1/z^2 + \sqrt2 z$는 $z^3 = 1/\sqrt2$인 $z$에서 $0$이고, 그런 $z$는 $|z| = 2^{-1/6} < 1$이어서 $\mathbb{D} - \{0\}$에 있습니다. [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 단사일 수 없습니다. 곧 (1)의 부등식만으로는 단사라는 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[(1)의 합에 $b_0$이 들어가지 않는 까닭은 무엇입니까?]
$b_0$을 바꾸는 것은 상 전체를 평행이동하는 것이라 단사인지도, 넓이도 달라지지 않습니다. 그래서 $b_0$에는 아무 제한이 없습니다.
:::

:::check[증명에서 $g$가 단사라는 가정은 어디에 쓰였습니까?]
두 곳입니다. (다)에서 바깥의 값이 이미 $|z| < s$에서 나왔으므로 고리의 점에서는 다시 나올 수 없다고 할 때, 그리고 (라)에서 고리의 상의 넓이를 계수로 어림할 때입니다.
:::

:::check[$|b_1| = 1$일 때 상에서 빠진 집합은 어떤 모양입니까? $g(z) = 1/z + b_1z$로 생각해 보십시오.]
$b_1 = \mu^2$인 $\mu$를 잡으면($|\mu| = 1$) $g(z) = \mu\bigl(1/(\mu z) + \mu z\bigr)$입니다. $\mu z$는 $\mathbb{D} - \{0\}$ 전체를 움직이므로, 상은 $1/z + z$의 상을 $\mu$배 한 것입니다. 빠진 집합은 $-2\mu$와 $2\mu$를 잇는 길이 $4$인 선분입니다.
:::
