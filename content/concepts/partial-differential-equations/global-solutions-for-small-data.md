---
title: 작은 자료의 매끄러운 해는 끝나지 않는다
title_en: Global Solutions for Small Data and the Structure of Weak Solutions
aliases: [작은 처음 속도의 대역 해, 결국 매끄러워지는 약한 해, 특이 시각, 르레의 구조 정리, 특이 시각의 집합의 크기, global solutions for small initial data, eventual regularity, singular time, Leray structure theorem, intervals of regularity]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35A01", "35B65", "76D05"]
level: grad
summary: 3차원 주기 상자에서 처음 속도의 크기와 기울기의 크기의 곱이 점성의 제곱보다 작으면 강한 해가 끝나지 않고 지수적으로 준다는 것을 증명한다. 거의 모든 시각에서 에너지 부등식을 만족하는 약한 해는 매끄럽지 않을 수 있는 시각의 집합이 영집합이고, 처음 에너지로 정해지는 시각 뒤에는 언제나 매끄럽다.
proof: full
requires: [local-strong-solutions-for-navier-stokes, periodic-flows-by-fourier-series, smoothness-of-strong-solutions, continuation-criterion-for-navier-stokes, scaling-and-critical-norms, solenoidal-spaces, trilinear-form-of-navier-stokes, leray-hopf-weak-solution, existence-of-leray-hopf-solutions, weak-strong-uniqueness-for-navier-stokes, weakly-continuous-functions-with-finite-dissipation, null-set-of-reals, countable-additivity-of-length, rationals-are-countable, sum-of-nonnegative-terms-over-a-set]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "따름정리 3.13 (pp.35–36), 정의 4.10, 정리 4.11 (p.52), 정리 4.12 (pp.53–54), 따름정리 4.13 과 그 뒤의 글 (pp.54–55)"
    checked: original
    note: "출처는 전체 공간 ℝ³, ν = 1 에서 ‖u₀‖‖∇u₀‖ 가 어떤 수보다 작으면 강한 해가 끝나지 않는다는 것, 만든 약한 해의 매끄러운 구간 밖의 집합이 영집합이고 C‖u₀‖⁴ 으로 눌린다는 것, 유한한 구간의 길이의 제곱근의 합의 어림을 증명한다. 따름정리 4.13 은 특이 시각의 집합의 차원이 1/2 이하라는 것이고, 1/2 차원 측도가 0 이라는 것은 다른 문헌을 가리키며 증명하지 않는다. (3)–(5)의 순서는 출처와 같다. 주기 상자에서의 상수, (1)의 증명과 감소율, (2), 로그로 고친 시각, (5)의 덮개의 증명은 이 사이트에서 썼다."
  - ref: leray-viscous-liquid-translation
    loc: "§21 (영어 번역은 PDF p.71 의 second case of regularity), §33 (PDF p.105), §34, 식 (6.4), (6.5) (PDF p.109)"
    checked: original
    note: "출처는 전체 공간에서 에너지와 기울기의 제곱의 곱을 ν⁴ 으로 나눈 것이 어떤 수보다 작으면 해가 불규칙해지지 않는다고 적고, 난류 해의 정칙 구간과 식 (6.4), (6.5)의 두 어림을 얻는다. 상수의 값은 적지 않는다."
  - ref: schoeffel-fluid-mechanics
    loc: "§13 (p.56), §14 의 3차원의 기울기 부등식과 그 끝 (pp.74–76)"
    checked: original
    note: "출처는 3차원에서 기울기의 제곱에 대한 미분 부등식을 얻고, 속도와 기울기의 제곱의 곱이 처음에 작으면 기울기가 커지지 않아 매끄러운 해가 끝나지 않는다고 적는다. (1)과 같은 결론이고 발상도 같다. p.76 은 소용돌이도로 같은 계산을 하며, 그 미분 부등식의 꼴이 (1)의 증명의 첫 부등식과 같다. 작다는 것의 기준은 값을 밝히지 않은 상수로 적는다. p.75 의 기준식은 부등호가 > 0 으로 적혀 있는데, 기울기가 줄어든다는 그 뒤의 말에 맞는 것은 < 0 이다. p.56 은 작은 처음 속도의 해가 끝나지 않는다는 것과 약한 해가 시간 전체에서 있다는 것을 말로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$, $\nu > 0$이고 힘은 $0$이다. 강한 해와 최대 존재 시각은 [[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]], $\lVert u \rVert_s$는 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]], $H_{\mathrm{per}}$와 $V_{\mathrm{per}}$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $\Theta_\nu(E)$는 [[continuation-criterion-for-navier-stokes|해가 끝나는 조건]]의 것이다. 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다.

**거의 모든 시각에서 에너지 부등식을 만족하는 해.** $u_0 \in H_{\mathrm{per}}$이고 $u$가 틀 (P)에서 처음 속도가 $u_0$이고 힘이 $0$인 $[0, \infty)$에서의 [[leray-hopf-weak-solution|르레–호프 약한 해]]라 하자. 영집합 $S \subseteq (0, \infty)$가 있어 $a \in [0, \infty) - S$이고 $t \ge a$이면
$$
\begin{aligned}
&\lVert u(t) \rVert^2 + 2\nu\int_a^t\lVert \mathsf{D}u \rVert^2\,ds \\
&\quad \le \lVert u(a) \rVert^2
\end{aligned}
$$
일 때, 이 항목에서 $u$가 **조건 (E)를 만족한다**고 한다. [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (2)의 해는 그 (4)에 의해 (E)를 만족한다. 그러므로 모든 $u_0 \in H_{\mathrm{per}}$에서 (E)를 만족하는 해가 있다. 모든 르레–호프 약한 해가 (E)를 만족한다고는 말하지 않는다.

**특이 시각.** $u$가 위와 같은 약한 해이고 $t > 0$이라 하자. $0 \le a < t < b$인 $a$, $b$가 있어 $s$에서의 값이 $u(a + s)$인 함수가 $[0, b - a)$ 위의 강한 해이면 $t$를 $u$의 **매끄러운 시각**, 그렇지 않으면 **특이 시각**(singular time)이라 한다. 매끄러운 시각 전체의 집합을 $G$, 특이 시각 전체의 집합을 $\Sigma = (0, \infty) - G$로 쓴다. 다음이 성립한다.

1. (**작은 처음 속도**) $u_0 \in V_{\mathrm{per}}$이고
   $$
   \delta = \frac{\bigl(\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert\bigr)^{1/2}}{\nu} < 1
   $$
   이면 처음 속도가 $u_0$인 강한 해 $u$의 최대 존재 시각은 $\infty$이다. $\lVert u \rVert\lVert \mathsf{D}u \rVert$와 $\lVert \mathsf{D}u \rVert$는 $[0, \infty)$에서 단조감소이고, $0 \le s \le t$이면
   $$
   \begin{aligned}
   \lVert \mathsf{D}u(t) \rVert &\le e^{-\nu(1 - \delta)(t - s)}\lVert \mathsf{D}u(s) \rVert, \\
   \lVert \mathsf{D}u(t) \rVert &\le e^{2\delta/(2 - \delta)}e^{-\nu t}\lVert \mathsf{D}u_0 \rVert
   \end{aligned}
   $$
   이다. 처음 속도가 $u_0$인 $[0, \infty)$에서의 르레–호프 약한 해는 $u$뿐이다. 특히 $\lVert \mathsf{D}u_0 \rVert < \nu$이면 이 모두가 성립한다.
2. (**끝나는 해는 작아지지 않는다**) $u_0 \in V_{\mathrm{per}}$이고 강한 해 $u$의 최대 존재 시각이 $T_* < \infty$이면, $0 \le t < T_*$인 모든 $t$에서 $\lVert u(t) \rVert\lVert \mathsf{D}u(t) \rVert \ge \nu^2$이다.
3. (**매끄러운 구간**) $u$가 (E)를 만족한다고 하자.
   - (i) $G$는 공집합이 아닌 열린집합이고 $\Sigma$는 영집합이다. $G$는 서로 만나지 않는 가산 개의 열린구간 $I = (a_I, b_I)$($0 \le a_I < b_I \le \infty$)의 합집합이다. 이 $I$들은 $G$에 포함되는 열린구간 가운데 더 늘일 수 없는 것 전체이고, 아래에서 $G$의 **성분**이라 부른다.
   - (ii) $I$가 그런 구간이고 $c \in I$이면 $u(c + s)$는 $[0, b_I - c)$ 위의 강한 해이고, $u$는 $\mathbb{R}^3 \times I$에서 매끄러운 주기해가 준다. $b_I < \infty$이면 $t \in I$에서 $\lVert \mathsf{D}u(t) \rVert^4 \ge \dfrac{8\nu^3}{27(b_I - t)}$이다.
   - (iii) $a \in [0, \infty) - S$이고 $u(a) \in V_{\mathrm{per}}$이며 $u(a)$를 처음 속도로 하는 강한 해의 최대 존재 시각이 $\tau$이면, $u$는 $[a, a + \tau)$에서 그 강한 해이고 $(a, a + \tau) \subseteq G$이다. $a = 0$일 때도 그렇다.
4. (**늦은 시각에는 매끄럽다**) $u$가 (E)를 만족하면 모든 $t \ge 0$에서 $\lVert u(t) \rVert \le e^{-\nu t}\lVert u_0 \rVert$이고
   $$
   \Sigma \subseteq \bigl(0, \Theta_\nu(\lVert u_0 \rVert)\bigr]
   $$
   이다. 따라서 $u$는 $\Theta_\nu(\lVert u_0 \rVert)$보다 늦은 모든 시각에서 매끄럽다. 실수 $C$와 $t_1$이 있어 $t \ge t_1$이면 $\lVert \mathsf{D}u(t) \rVert \le Ce^{-\nu t}$이다.
5. (**특이 시각은 드물다**) $u$가 (E)를 만족한다고 하자.
   - (i) $b_I < \infty$인 모든 구간 $I$에 걸친 합이
     $$
     \begin{aligned}
     &\sum_{b_I < \infty}(b_I - a_I)^{1/2} \\
     &\quad \le \Bigl(\frac{27}{128}\Bigr)^{1/2}\frac{\lVert u_0 \rVert^2}{\nu^{5/2}}
     \end{aligned}
     $$
     을 만족한다.
   - (ii) 모든 $\varepsilon > 0$에 대하여, $\Sigma \subseteq \bigcup_{j=1}^{N}[c_j, d_j]$이고 $\sum_{j=1}^{N}(d_j - c_j)^{1/2} < \varepsilon$인 자연수 $N$과 실수 $c_j \le d_j$가 있다.
:::

:::english
Let $n = 3$ and $\nu > 0$, with no force. Strong solutions and maximal times of existence are those of the entry on local existence, $\lVert u \rVert_s$ is from the entry on periodic flows, $H_{\mathrm{per}}$ and $V_{\mathrm{per}}$ are from the entry on divergence-free fields, and $\Theta_\nu(E)$ is from the entry on the continuation criterion. Null sets are null sets of reals.

**Solutions with the energy inequality from almost every time.** Let $u_0 \in H_{\mathrm{per}}$ and let $u$ be a Leray–Hopf weak solution on $[0, \infty)$ in the frame (P) with initial velocity $u_0$ and zero force. In this entry $u$ satisfies condition (E) if there is a null set $S \subseteq (0, \infty)$ such that $\lVert u(t) \rVert^2 + 2\nu\int_a^t\lVert \mathsf{D}u \rVert^2\,ds \le \lVert u(a) \rVert^2$ whenever $a \in [0, \infty) - S$ and $t \ge a$. The solution in (2) of the entry on existence satisfies (E) by (4) there, so every $u_0 \in H_{\mathrm{per}}$ has a solution with (E). It is not claimed that every Leray–Hopf weak solution satisfies (E).

**Singular times.** Let $u$ be such a weak solution and $t > 0$. If there are $0 \le a < t < b$ such that the function with value $u(a + s)$ at $s$ is a strong solution on $[0, b - a)$, then $t$ is a smooth time of $u$; otherwise it is a **singular time**. Let $G$ be the set of smooth times and $\Sigma = (0, \infty) - G$ the set of singular times. The following hold.

1. (Small initial velocities) Let $u_0 \in V_{\mathrm{per}}$ with $\delta = (\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert)^{1/2}/\nu < 1$. Then the strong solution $u$ with initial velocity $u_0$ has maximal time of existence $\infty$. The functions $\lVert u \rVert\lVert \mathsf{D}u \rVert$ and $\lVert \mathsf{D}u \rVert$ are nonincreasing on $[0, \infty)$, and for $0 \le s \le t$ we have $\lVert \mathsf{D}u(t) \rVert \le e^{-\nu(1 - \delta)(t - s)}\lVert \mathsf{D}u(s) \rVert$ and $\lVert \mathsf{D}u(t) \rVert \le e^{2\delta/(2 - \delta)}e^{-\nu t}\lVert \mathsf{D}u_0 \rVert$. The only Leray–Hopf weak solution on $[0, \infty)$ with initial velocity $u_0$ is $u$. In particular all this holds if $\lVert \mathsf{D}u_0 \rVert < \nu$.
2. (A solution that ends does not become small) If $u_0 \in V_{\mathrm{per}}$ and the strong solution $u$ has maximal time of existence $T_* < \infty$, then $\lVert u(t) \rVert\lVert \mathsf{D}u(t) \rVert \ge \nu^2$ for all $0 \le t < T_*$.
3. (Intervals of smoothness) Let $u$ satisfy (E).
   - (i) $G$ is a nonempty open set and $\Sigma$ is a null set. $G$ is the union of countably many pairwise disjoint open intervals $I = (a_I, b_I)$ with $0 \le a_I < b_I \le \infty$. These $I$ are exactly the open intervals in $G$ that cannot be enlarged within $G$; they are called the components of $G$.
   - (ii) If $I$ is such an interval and $c \in I$, then $u(c + s)$ is a strong solution on $[0, b_I - c)$, and $u$ is given by a smooth periodic solution on $\mathbb{R}^3 \times I$. If $b_I < \infty$, then $\lVert \mathsf{D}u(t) \rVert^4 \ge \frac{8\nu^3}{27(b_I - t)}$ for $t \in I$.
   - (iii) If $a \in [0, \infty) - S$, $u(a) \in V_{\mathrm{per}}$ and the strong solution with initial velocity $u(a)$ has maximal time of existence $\tau$, then $u$ is that strong solution on $[a, a + \tau)$ and $(a, a + \tau) \subseteq G$. This includes $a = 0$.
4. (Smoothness at late times) If $u$ satisfies (E), then $\lVert u(t) \rVert \le e^{-\nu t}\lVert u_0 \rVert$ for all $t \ge 0$, and $\Sigma \subseteq (0, \Theta_\nu(\lVert u_0 \rVert)]$. Hence $u$ is smooth at all times later than $\Theta_\nu(\lVert u_0 \rVert)$. There are real numbers $C$ and $t_1$ with $\lVert \mathsf{D}u(t) \rVert \le Ce^{-\nu t}$ for $t \ge t_1$.
5. (Singular times are rare) Let $u$ satisfy (E).
   - (i) The sum over all intervals $I$ with $b_I < \infty$ satisfies $\sum_{b_I < \infty}(b_I - a_I)^{1/2} \le (\frac{27}{128})^{1/2}\frac{\lVert u_0 \rVert^2}{\nu^{5/2}}$.
   - (ii) For every $\varepsilon > 0$ there are a natural number $N$ and real numbers $c_j \le d_j$ with $\Sigma \subseteq \bigcup_{j=1}^{N}[c_j, d_j]$ and $\sum_{j=1}^{N}(d_j - c_j)^{1/2} < \varepsilon$.
:::

## 직관

대류항은 기울기를 키우려 하고 점성은 줄이려 합니다. 기울기의 방정식에서 대류항의 몫은 점성의 몫과 똑같은 꼴 $\lVert u \rVert_2^2$에 $(\lVert u \rVert\lVert \mathsf{D}u \rVert)^{1/2}$을 곱한 것으로 눌립니다. 그래서 이 수가 $\nu$보다 작으면 점성이 이깁니다. 이기면 기울기와 에너지가 줄고, 그러면 그 수는 더 작아지므로 계속 이깁니다. 언덕을 내려가기 시작한 공이 골짜기를 벗어나지 못하는 것과 같습니다.

$\lVert u \rVert\lVert \mathsf{D}u \rVert$는 3차원의 [[scaling-and-critical-norms|크기 바꾸기]]에 변하지 않는 바로 그 곱이고, 속도의 노름은 $\nu$에 비례하므로 $\nu^2$과 견주는 것이 맞습니다. 조건에 나온 $1$이라는 수는 우리가 쓴 부등식에서 나온 것입니다. 이것이 가장 좋은 수인지는 다루지 않습니다.

약한 해에는 이보다 놀라운 일이 있습니다. 에너지 부등식에 의해 $\lVert \mathsf{D}u \rVert^2$의 시간 적분이 유한하므로, 기울기는 언젠가 작아져야 합니다. 작아진 시각에서 다시 시작하면 (1)에 의해 그 뒤로는 강한 해입니다. 그러므로 처음에 아무리 거칠고 세찬 흐름이라도, 밖에서 힘을 주지 않으면 늦은 시각에는 매끄럽습니다. 매끄러움이 깨질 수 있는 때는 처음의 얼마 동안뿐입니다.

그 얼마 동안에도 깨지는 시각은 드물어야 합니다. 매끄러운 구간 하나가 끝나려면 기울기가 $(b - t)^{-1/4}$의 빠르기로 커져야 하고, 그 대가로 구간의 길이의 제곱근에 비례하는 에너지를 내야 합니다. 에너지가 한정되어 있으므로 구간의 길이의 제곱근을 모두 더한 것이 유한합니다. (5)의 (ii)는 [[hausdorff-measure|하우스도르프 측도]]의 말로 특이 시각의 집합의 $\frac12$차원 측도가 $0$이라는 것입니다.

여기서 말하지 않는 것을 분명히 적어 둡니다. 특이 시각이 하나라도 있는 예는 알려져 있지 않습니다. 이 정리는 특이 시각이 있다면 얼마나 드물어야 하는지를 말할 뿐입니다. 3차원에서 매끄러운 처음 속도의 해가 언제나 끝까지 매끄러운지, 곧 그때 $\Sigma$가 늘 공집합인지는 풀리지 않은 문제입니다. 작은 처음 속도의 정리 (1)은 그 물음의 쉬운 쪽 끝을 답한 것입니다.

(3)–(5)는 (E)를 만족하는 해에 대한 것입니다. 르레–호프 약한 해의 정의는 시각 $0$에서 시작하는 에너지 부등식만 요구하므로, 도중에서 다시 시작하는 이 논법을 모든 르레–호프 약한 해에 쓸 수 없습니다.

## 증명

:::idea
대류항의 셋째 어림에서 $\lVert u \rVert\lVert \mathsf{D}u \rVert < \nu^2$이면 기울기가 줄어든다. 약한 해에서는 $u(a) \in V_{\mathrm{per}}$인 거의 모든 시각 $a$에서 다시 시작해 강한 해와 같다는 것을 쓴다. 그러면 특이 시각은 영집합의 원소이거나 매끄러운 구간의 왼쪽 끝이다. 구간이 끝나는 빠르기를 에너지 부등식에 넣어 길이를 누른다.
:::

:::hint
(1)에서는 $\lVert u \rVert\lVert \mathsf{D}u \rVert < \nu^2$인 동안 두 노름이 모두 줄어들므로 이 조건이 깨질 수 없다는 것을 보인다.
:::

:::hint
매끄러운 구간 $(a, b)$에서 $b < \infty$이면 $2\nu\int_a^b\lVert \mathsf{D}u \rVert^2 \ge 4\nu(\frac{8\nu^3}{27})^{1/2}(b - a)^{1/2}$이다.
:::

:::hint
(4)에서는 $\Sigma$가 영집합이므로 유한한 구간들의 길이의 합이 가장 늦은 특이 시각과 같다. 길이의 합은 길이의 제곱근의 합의 제곱 이하이다.
:::

:::proof
강한 해의 국소 존재, 강한 해는 매끄럽다, 푸리에 계수, 해가 끝나는 조건 항목의 번호를 차례로 국소 (5), 매끄러움 (1), 계수 (4), 끝 (4)처럼 부른다. $P(h) = \lVert h \rVert\lVert \mathsf{D}h \rVert$로 쓴다.

**1의 증명.** $r(t) = P(u(t))^{1/2}/\nu$이고 $y = \lVert u \rVert_1^2$이라 하자. $r$와 $y$는 $[0, T_*)$에서 연속이다. [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (1)의 등식에서 $s = 1$로 두고 계수 (4)의 (iv)의 셋째 어림을 쓰면 $0 < t < T_*$에서
$$
y' \le -2\nu(1 - r)\lVert u \rVert_2^2 \quad (\mathrm{a})
$$
이다. 같은 등식에서 $s = 0$으로 두면 $\lVert u \rVert$는 단조감소이고 $\lVert u(t) \rVert \le e^{-\nu t}\lVert u_0 \rVert$이다(계수 (4)의 (ii)와 $\lVert u \rVert_1 \ge \lVert u \rVert$). $[0, t]$에서 $r < 1$인 $t < T_*$ 전체의 상한을 $T'$이라 하자. $r(0) = \delta < 1$이므로 $T' > 0$이다. $[0, T')$에서 $y$와 $\lVert u \rVert$가 단조감소이므로 $r$도 그렇고 $r \le \delta$이다. $T' < T_*$이면 연속에 의해 $r(T') \le \delta < 1$이고 $T'$보다 조금 뒤까지 $r < 1$이므로 어긋난다. 그러므로 $[0, T_*)$에서 $r \le \delta$이다. $\lVert \mathsf{D}u \rVert$가 단조감소이므로 국소 (5)에 의해 $T_* = \infty$이다.

$\lVert u \rVert_2^2 \ge y$이므로 (a)에서
$$
y' \le -2\nu(1 - r)y \quad (\mathrm{b})
$$
이고, $r \le \delta$에서 첫 감소 어림이 나온다. 그러면 $r(t) \le \delta e^{-\nu(1 - \delta/2)t}$이므로
$$
\nu\int_0^tr\,ds \le \frac{\delta}{1 - \delta/2} = \frac{2\delta}{2 - \delta}
$$
이고, (b)를 적분하면 둘째 감소 어림이 나온다. $\lVert u_0 \rVert \le \lVert \mathsf{D}u_0 \rVert$이므로 $\lVert \mathsf{D}u_0 \rVert < \nu$이면 $\delta < 1$이다.

**강한 해와 약한 해.** $v$가 $[0, \tau)$ 위의 강한 해이면 매끄러움 (4)의 약한 꼴이 성립한다. 그 식의 마지막 피적분함수는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (6)에 의해 $-B_\varphi(v, v) = -b(v, v, J_Q\varphi)$이다. 그러므로 $v$는 [[weak-strong-uniqueness-for-navier-stokes|약한 해와 좋은 해의 일치]]의 (3)의 가정 (i)을 만족하고, 처음 속도가 $v(0)$인 $[0, \infty)$에서의 모든 르레–호프 약한 해는 $[0, \tau)$에서 $v$와 같다 $(*)$. (1)의 유일성은 $\tau = \infty$인 경우이다.

**2의 증명.** 어떤 $t_0 < T_*$에서 $P(u(t_0)) < \nu^2$이라 하자. (1)에 의해 $u(t_0)$을 처음 속도로 하는 강한 해 $v$가 $[0, \infty)$에서 있고, 국소 (4)에 의해 $[t_0, T_*)$에서 $u(t) = v(t - t_0)$이다. $t \ge T_*$에서 $u(t) = v(t - t_0)$으로 늘이면 처음 속도가 $u_0$인 $[0, \infty)$ 위의 강한 해가 되어 국소 (5)에 어긋난다.

**3의 증명.** $Z = \{s > 0 : u(s) \notin V_{\mathrm{per}}\}$라 하자. 자연수 $N$마다 $Z \cap [0, N]$의 영 덮개열 하나가 $u$만으로 정해지므로([[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (2)의 (i)) $Z$는 영집합이다(ℝ 의 영집합 항목의 (4)).

(iii) 르레–호프 약한 해의 (2)에 의해 $u(a + \cdot)$는 처음 속도가 $u(a)$인 $[0, \infty)$에서의 약한 해이고, $a \notin S$이므로 에너지 부등식을 만족한다. 곧 르레–호프 약한 해이다. $(*)$에 의해 $[0, \tau)$에서 그 강한 해와 같다. 매끄러운 시각의 뜻에 의해 $(a, a + \tau) \subseteq G$이다.

(i) 뜻에 의해 $G$는 열린집합이다. $t \in G$마다 $t$를 포함하고 $G$에 포함되는 열린구간을 모두 합친 것은, 모두가 $t$를 포함하므로 다시 열린구간이고 더 늘일 수 없다. 두 점에서 얻은 이런 구간이 만나면 둘의 합집합도 $G$에 포함되는 열린구간이므로 둘은 같다. 이것이 성분이다. 정해진 유리수의 열거에서 성분마다 그 안의 첫 유리수를 대응시키면 성분은 가산 개이다([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]). $t \in \Sigma - (S \cup Z)$이면 (iii)에 의해 어떤 $\tau > 0$에서 $(t, t + \tau) \subseteq G$이고 $t \notin G$이므로, $t$는 어떤 성분의 왼쪽 끝이다. 왼쪽 끝 전체의 집합은 가산이므로 $\Sigma$는 세 영집합 $S$, $Z$, 왼쪽 끝의 집합의 합집합에 포함되고 영집합이다(ℝ 의 영집합 항목의 (3), (5)). $(0, \infty)$는 영집합이 아니므로 $G$는 공집합이 아니다.

(ii) $I$의 점마다 그 둘레의 시각에서 $u$는 어떤 강한 해를 처음 시각이 아닌 곳에서 본 것이다. 그래서 $u$는 $I$에서 $\lVert \cdot \rVert_1$로 연속이고, $\operatorname{lap} u$는 연속이며, $u$는 연속미분가능하고 방정식을 만족한다. $c \in I$이면 이것은 $c$에서도 성립하므로 $u(c + \cdot)$는 $[0, b_I - c)$ 위의 강한 해이다($\int\lVert u \rVert_2^2$은 연속함수의 적분이다). 매끄러움 (2)에서 평균이 $0$인 압력은 하나뿐이므로 $c$를 바꾸어도 같은 주기해이다.

$b_I < \infty$라 하자. $b_I$는 $G$의 점이 아니다. $I$는 영집합이 아니고, $I$의 임의의 점의 왼쪽에 있는 $I$의 부분도 그렇다. 그러므로 $S$에 들지 않는 $c \in I$를 $a_I$에 얼마든지 가깝게 잡을 수 있다. $u(c)$를 처음 속도로 하는 강한 해의 최대 존재 시각을 $\tau$라 하자. 위에서 본 것에 의해 $\tau \ge b_I - c$이고, $\tau > b_I - c$이면 (iii)에 의해 $b_I \in G$가 되므로 $\tau = b_I - c$이다. 국소 (5)에 의해 $[c, b_I)$에서 적힌 부등식이 성립하고, $c$를 $a_I$에 가깝게 잡으면 $I$ 전체에서 성립한다.

**길이의 어림.** $c \in [0, \infty) - S$라 하자. $b_I < \infty$이고 $b_I > c$인 성분 $I$마다 $\ell_I(c) = b_I - \max\{a_I, c\}$로 쓰면
$$
\begin{aligned}
&\sum_I\ell_I(c)^{1/2} \\
&\quad \le \Bigl(\frac{27}{128}\Bigr)^{1/2}\frac{\lVert u(c) \rVert^2}{\nu^{5/2}} \quad (\mathrm{c})
\end{aligned}
$$
이다. 실제로 (3)의 (ii)에 의해 $I \cap (c, \infty)$에서의 $\lVert \mathsf{D}u \rVert^2$의 적분은
$$
\begin{aligned}
&\Bigl(\frac{8\nu^3}{27}\Bigr)^{1/2}\int_{b_I - \ell_I(c)}^{b_I}\frac{ds}{(b_I - s)^{1/2}} \\
&\quad = 2\Bigl(\frac{8\nu^3}{27}\Bigr)^{1/2}\ell_I(c)^{1/2}
\end{aligned}
$$
이상이다. 유한 개의 성분에서 더한 것은 $c$에서 시작하는 에너지 부등식에 의해 $\frac{1}{2\nu}\lVert u(c) \rVert^2$ 이하이고, $\frac{1}{4\nu}(\frac{27}{8\nu^3})^{1/2} = (\frac{27}{128})^{1/2}\nu^{-5/2}$이다. 유한 부분합의 상한을 취하면 (c)이다. $c = 0$으로 두면 (5)의 (i)이다.

**구간의 길이.** $0 \le c < d$이면
$$
d - c \le \sum_I|I \cap (c, d)| \quad (\mathrm{d})
$$
이다. $|\cdot|$은 구간의 길이이고 공집합이면 $0$이다. 이것을 보자. $c < c' < d' < d$이고 $\eta > 0$이라 하자. $\Sigma$는 영집합이므로 길이의 합이 $\eta$보다 작은 열린구간열로 덮인다(ℝ 의 영집합 항목의 (1)). 이 구간열과 공집합이 아닌 $I \cap (c, d)$들을 번갈아 늘어놓으면 $[c', d']$을 덮으므로 [[countable-additivity-of-length|길이의 가산 가법성]]의 (1)에 의해 $d' - c' \le \sum_I|I \cap (c, d)| + \eta$이다. $\eta \to 0$, $c' \to c$, $d' \to d$로 보낸다.

**4의 증명: 에너지.** $t > 0$이라 하고 $e(s) = \lVert u(s) \rVert^2$으로 쓴다. $3$ 이상인 자연수 $N$에 대하여 $h = t/N$으로 두고 $s_0 = 0$, $s_N = t$, $1 \le i < N$이면 $s_i \notin S$이고 $|s_i - ih| \le h/N$인 $s_i$를 잡는다. 영집합은 구간을 포함하지 않으므로 이런 $s_i$가 있다. $s_i - s_{i-1} \ge h(1 - \frac2N)$이다. $s \in [s_{i-1}, s_i] - S$이면 $e(s) \ge e(s_i)$이고, 거의 모든 $s$에서 $\lVert \mathsf{D}u(s) \rVert^2 \ge e(s)$이므로, $s_{i-1}$에서 시작하는 에너지 부등식에서
$$
\Bigl(1 + 2\nu h\bigl(1 - \tfrac2N\bigr)\Bigr)e(s_i) \le e(s_{i-1})
$$
이다. $i = 1, \dots, N$에서 곱하면 $e(t) \le (1 + \frac{2\nu t}{N}(1 - \frac2N))^{-N}\lVert u_0 \rVert^2$이고 $N \to \infty$로 보내면 $e(t) \le e^{-2\nu t}\lVert u_0 \rVert^2$이다.

**4의 증명: 늦은 시각.** $P(u(c)) < \nu^2$인 $c \in (0, \infty) - (S \cup Z)$가 있다. 없다면 $u_0 \ne 0$이고 거의 모든 $s$에서 $\lVert \mathsf{D}u(s) \rVert^2 \ge \nu^4/\lVert u(s) \rVert^2 \ge \nu^4/\lVert u_0 \rVert^2$이므로, $\int_0^T\lVert \mathsf{D}u \rVert^2 \le \lVert u_0 \rVert^2/(2\nu)$가 큰 $T$에서 어긋나기 때문이다. (1)과 (3)의 (iii)에 의해 $(c, \infty) \subseteq G$이고, 둘째 감소 어림에서 $t \ge c$일 때 $\lVert \mathsf{D}u(t) \rVert \le e^2e^{-\nu(t - c)}\lVert \mathsf{D}u(c) \rVert$이다. 마지막 말이 나왔다.

$(c, \infty)$를 포함하는 성분을 $(a_\infty, \infty)$라 하자. $\Sigma \subseteq (0, a_\infty]$이고 다른 성분은 모두 $b_I \le a_\infty$이다. $c \in [0, a_\infty) - S$이면 (d), (c)와 앞에서 얻은 $\lVert u(c) \rVert \le e^{-\nu c}\lVert u_0 \rVert$에 의해
$$
\begin{aligned}
&a_\infty - c \le \sum_I\ell_I(c) \\
&\ \le \Bigl(\sum_I\ell_I(c)^{1/2}\Bigr)^2 \\
&\ \le \frac{27\lVert u_0 \rVert^4}{128\nu^5}e^{-4\nu c}
\end{aligned}
$$
이다. 양끝은 $c$의 연속함수이고 $S$에 들지 않는 $c$는 조밀하므로 이 부등식은 모든 $c \in [0, a_\infty)$에서 성립하고, $c \ge a_\infty$이면 분명하다. 그러므로 $\xi = \frac{27}{32}\lVert u_0 \rVert^4\nu^{-4}$일 때 모든 $c \ge 0$에서 $a_\infty \le c + \frac{\xi}{4\nu}e^{-4\nu c}$이다. $\xi \le 1$이면 $c = 0$, $\xi > 1$이면 $c = \frac{\ln\xi}{4\nu}$로 두면 $a_\infty \le \Theta_\nu(\lVert u_0 \rVert)$이다.

**5의 증명.** (i)은 보였다. (ii) $\varepsilon > 0$이라 하자. $a_\infty = 0$이면 $\Sigma$는 공집합이므로 $c_1 = d_1 = 0$으로 둔다. $a_\infty > 0$이라 하자. (i)의 합이 유한하므로, $b_I < \infty$인 성분의 유한집합 $F$가 있어 나머지 성분의 $(b_I - a_I)^{1/2}$의 합이 $\varepsilon$보다 작다([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (2)의 (iv), (6)). $[0, a_\infty]$에서 $F$의 구간을 모두 빼면 유한 개의 닫힌구간이나 한 점 $[c_j, d_j]$($1 \le j \le N$)가 남고, 이들은 $\Sigma$를 덮는다. $b_I < \infty$이고 $F$에 들지 않는 성분은 이 가운데 꼭 하나에 포함된다. $c_j < d_j$이면 (d)에 의해
$$
\begin{aligned}
&(d_j - c_j)^{1/2} \\
&\ \le \sum_{I \subseteq [c_j, d_j]}(b_I - a_I)^{1/2}
\end{aligned}
$$
이다. $j$에 대하여 더하면 왼쪽의 합은 $\varepsilon$보다 작다.
:::

## 예시와 반례

:::example[조건이 허락하는 속도]
$u_0$가 $\alpha(\sin x_2, \sin x_3, \sin x_1)$이 주는 원소이고 $\alpha > 0$이라 합시다. 대류항은 기울기가 아니므로 압력으로 지울 수 없습니다. 진동수의 크기는 모두 $1$이고 $\lVert u_0 \rVert^2 = \lVert \mathsf{D}u_0 \rVert^2 = 12\pi^3\alpha^2$이므로 (1)의 조건은
$$
\alpha < \frac{\nu}{(12\pi^3)^{1/2}} \approx 0.052\,\nu
$$
입니다. 속도의 최댓값 $\sqrt3\,\alpha$에 상자의 한 변 $2\pi$를 곱해 $\nu$로 나누면 약 $0.56$보다 작아야 합니다. 꿀처럼 느린 흐름입니다. 이 정리가 답하는 흐름은 세찬 흐름이 아닙니다.
:::

:::example[센 흐름도 늦게는 매끄럽다]
$\nu = 1$이고 $\lVert u_0 \rVert = 10$인 $u_0 \in H_{\mathrm{per}}$를 아무것이나 잡읍시다. 기울기는 무한해도 됩니다. (E)를 만족하는 해의 특이 시각은 있다면 모두 $\Theta_1(10) \approx 2.51$ 이하입니다. 유한한 매끄러운 구간의 길이의 제곱근의 합은 $100\sqrt{27/128} \approx 45.9$ 이하입니다. 그러므로 길이가 $0.01$ 이상인 유한한 구간은 $459$개를 넘지 않습니다.
:::

:::counterexample[작지 않아도 끝나지 않는 해가 있다]
$\alpha$가 실수이고 $u_0$를
$$
\alpha\begin{pmatrix} \sin x_3 + \cos x_2 \\ \sin x_1 + \cos x_3 \\ \sin x_2 + \cos x_1 \end{pmatrix}
$$
이 준다고 합시다. 이 벡터장은 자기 자신의 컬과 같아서 $(\widetilde{u} \cdot \nabla)\widetilde{u} = \operatorname{grad}\frac12|\widetilde{u}|^2$이고, 강한 해는 $e^{-\nu t}u_0$입니다. $\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert = 24\pi^3\alpha^2$은 $\alpha$를 키우면 얼마든지 커지지만 해는 끝나지 않습니다. (1)의 조건은 충분조건일 뿐입니다.
:::

:::counterexample[에너지만 작아서는 조건을 얻지 못한다]
$\nu = 1$이고 $u_0$가 $\frac{1}{100}(\sin 100x_2, 0, 0)$이 주는 원소이면 $\lVert u_0 \rVert^2 \approx 0.0124$이지만 $\lVert \mathsf{D}u_0 \rVert = 100\lVert u_0 \rVert$이므로 $\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert \approx 1.24 > 1$입니다. 에너지가 아주 작아도 (1)의 가정이 깨질 수 있습니다. 이 흐름의 대류항은 $0$이므로 해는 끝나지 않습니다. 가정을 확인할 수 없다는 것과 결론이 거짓이라는 것은 다릅니다.
:::

:::remark[유일성에 대하여]
(3)–(5)는 해가 하나뿐이라고 말하지 않습니다. $u_0 \in V_{\mathrm{per}}$이면 강한 해가 있는 동안 르레–호프 약한 해는 하나뿐이지만, 그 시각을 지나거나 $u_0$가 $V_{\mathrm{per}}$의 원소가 아니면 이 항목은 유일성을 주지 않습니다.

전체 공간 $\mathbb{R}^3$에서는 힘이 없을 때에도 처음 속도가 같은 르레–호프 약한 해가 여럿인 예가 있다는 컴퓨터 보조 증명이 프리프린트(Hou, Wang, Yang, arXiv:2509.25116)로 나와 있습니다. 이 사이트는 그 증명을 확인하지 않았습니다.
:::

## 확인 질문

:::check[$\nu = 1$이고 $\lVert u_0 \rVert = 1$이다. (E)를 만족하는 해가 길이가 $0.25$인 유한한 매끄러운 구간을 가질 수 있는가?]
가질 수 없습니다. (5)의 (i)에 의해 유한한 구간 하나의 길이의 제곱근은 $\sqrt{27/128} \approx 0.459$ 이하인데 $\sqrt{0.25} = 0.5$입니다. 같은 까닭으로 특이 시각은 모두 $27/128 \approx 0.211$ 이하입니다.
:::

:::check[(3)의 증명에서 특이 시각이 매끄러운 구간의 왼쪽 끝이 되는 경우가 있다. $S$와 $Z$에 들지 않는 시각이 왜 바로 매끄러운 시각은 아닌가?]
그 시각에서 다시 시작하면 바로 뒤의 시각은 모두 매끄럽습니다. 그러나 바로 앞의 시각에 대해서는 아무것도 모릅니다. 매끄러운 시각은 앞뒤를 함께 포함하는 구간에서 강한 해일 것을 요구합니다.
:::

:::check[작은 처음 속도의 정리에서 $\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert$ 대신 $\lVert u_0 \rVert$만 작다고 가정하는 정리가 있다고 하자. 전체 공간에서 그것은 얼마나 센 정리인가?]
3차원의 전체 공간에서는 크기 바꾸기로 $\lVert u_0 \rVert$를 얼마든지 작게 할 수 있고, 해가 끝나는지 아닌지는 크기 바꾸기에 변하지 않습니다. 그러므로 그런 정리는 모든 처음 속도에서 해가 끝나지 않는다는 말과 같습니다. 그것은 풀리지 않은 문제입니다.
:::
