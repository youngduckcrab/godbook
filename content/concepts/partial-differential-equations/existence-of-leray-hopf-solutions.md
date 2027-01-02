---
title: 르레–호프 약한 해의 존재
title_en: Existence of Leray–Hopf Weak Solutions
aliases: [르레의 존재 정리, 호프의 존재 정리, 갈레르킨 방법으로 만든 약한 해, Leray–Hopf existence theorem, Galerkin approximation of the Navier–Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35A01"]
level: grad
summary: "2차원과 3차원의 모든 유계 영역과 주기 상자에서, 에너지가 유한한 처음 속도와 연속인 힘마다 모든 시각에 걸친 르레–호프 약한 해가 있다는 것을 증명한다. 유한 개의 고유함수로 줄인 방정식을 풀고, 수렴하는 부분열을 정해진 규칙으로 잡는다. 거의 모든 시각에서 시작하는 에너지 부등식과 지수적인 감소도 이 해에서 증명한다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - leray-hopf-weak-solution
  - weakly-continuous-functions-with-finite-dissipation
  - weakly-convergent-subsequence
  - subsequence
  - null-set-of-reals
  - system-of-first-order-equations
  - maximal-solution
  - maximal-solution-leaves-compact-sets
  - continuously-differentiable-maps-are-locally-lipschitz
  - rationals-are-countable
  - operations-on-countable-sets
  - lebesgue-monotone-convergence-theorem
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "4.2절, 정리 4.7 과 그 증명 (pp.45–50)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 대류항의 속도를 매끄럽게 고친 방정식의 해로 근사하고, 대각선 논법으로 수렴하는 부분열을 잡는다. 이 항목은 유계 영역과 주기 상자에서 고유함수로 줄인 방정식을 쓰고, 힘과 선형항을 넣으며, 부분열을 정하는 규칙을 적는다. 거의 모든 시각에서 시작하는 에너지 부등식을 얻는 순서는 출처의 증명의 단계 3, 4 와 같다."
  - ref: leray-viscous-liquid-translation
    loc: "§26, 식 (5.1) (원문 p.231, PDF p.79), §31 의 Existence theorem (원문 p.241, PDF p.99)"
    checked: original
    note: "출처는 전체 공간에서 대류항의 속도를 매끄럽게 고친 방정식 (5.1)의 해의 극한으로, 제곱적분가능하고 발산이 0 인 모든 처음 상태에 난류 해가 있다는 것을 증명한다."
  - ref: maeda-soga-chorin-projection
    loc: "2.3절, 정리 2.11–2.13 (p.13), 2.4절, 정리 2.15 (p.14)"
    checked: original
    note: "출처는 3차원 유계 영역에서 사영법으로 만든 근사해의 부분열이 약한 해로 수렴한다는 것을 적고, 대각선 논법으로 모든 시각에 걸친 약한 해를 얻는다. 이 항목의 근사는 고유함수로 줄인 방정식이고 출처의 것과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\lambda_k$, $e_k$, $c_k$, $P_K$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $b$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]], 약한 해는 [[leray-hopf-weak-solution|르레–호프 약한 해]]의 것이다. 첨자열은 [[subsequence|부분수열]], 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다. (D)에서 $\Omega$는 공집합이 아닌 유계 열린집합이면 되고, 경계가 매끄럽다거나 $\Omega$가 연결이라는 가정은 없다. $u_0 \in H$이고 $f : [0, \infty) \to \mathbf{L}^2(\Omega)^n$은 연속이다. 다음이 성립한다.

1. (**갈레르킨 방정식**) 자연수 $m$마다, $e_1, \dots, e_m$의 일차결합을 값으로 갖고 모든 $k \le m$과 $t \ge 0$에서
   $$
   \begin{aligned}
   &c_k(u_m)' = -\nu\lambda_kc_k(u_m) \\
   &\quad - b(u_m, u_m, e_k) + \langle f, e_k \rangle
   \end{aligned}
   $$
   이며 $u_m(0) = P_mu_0$인 연속미분가능한 $u_m : [0, \infty) \to H$가 정확히 하나 있다. 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\tfrac12\lVert u_m(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u_m \rVert^2\,ds \\
   &\quad = \tfrac12\lVert P_mu_0 \rVert^2 + \int_0^t\langle f, u_m \rangle\,ds
   \end{aligned}
   $$
   이다. $u_m$을 $m$째 **갈레르킨 근사**라 부른다.
2. (**수렴하는 부분열**) $(m_i)$가 첨자열이라 하자. $(u_{m_i})$의 부분열 $(w_j)$와 $[0, \infty)$에서의 르레–호프 약한 해 $u$가 있어, $u$의 처음 속도는 $u_0$, 힘은 $f$이고, 모든 $T > 0$과 $k$에서 $c_k(w_j(t))$는 $c_k(u(t))$로 $t \in [0, T]$에 대하여 고르게 수렴하며 $\int_0^T\lVert w_j - u \rVert^2\,ds \to 0$이다. 이 부분열은 $(u_m)$과 $(m_i)$로 적히는 규칙으로 정해진다.
3. (**존재**) 그러므로 처음 속도가 $u_0$이고 힘이 $f$인 $[0, \infty)$에서의 르레–호프 약한 해가 있다. 힘이 $[0, T]$에서만 주어진 연속함수이면 $[0, T]$에서의 르레–호프 약한 해가 있다. 하나뿐이라는 것은 주장하지 않는다.
4. (**다른 시각에서 시작하는 에너지 부등식**) (2)의 $u$에 대하여 영집합 $S \subseteq (0, \infty)$가 있어, $a \in [0, \infty) - S$이고 $t \ge a$이면
   $$
   \begin{aligned}
   &\tfrac12\lVert u(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}u \rVert^2\,ds \\
   &\quad \le \tfrac12\lVert u(a) \rVert^2 + \int_a^t\langle f, u \rangle\,ds
   \end{aligned}
   $$
   이다. 따라서 그런 $a$에서, $s$에서의 값이 $u(a + s)$인 함수는 처음 속도가 $u(a)$이고 힘이 $f(a + s)$인 $[0, \infty)$에서의 르레–호프 약한 해이다.
5. (**힘이 없으면 지수적으로 준다**) $f = 0$이면 (2)의 $u$는 모든 $t \ge 0$에서
   $$
   \lVert u(t) \rVert \le e^{-\nu\lambda_1t}\lVert u_0 \rVert
   $$
   를 만족한다.
6. (**선형항을 더한 방정식**) $q : V \times V \to \mathbb{R}$가 쌍선형이고 $A \ge 0$이 모든 $h, k \in V$에서
   $$
   \begin{aligned}
   |q(h, k)| &\le A\lVert h \rVert\lVert \mathsf{D}k \rVert, \\
   |q(h, k) + q(k, h)| &\le 2A\lVert h \rVert\lVert k \rVert
   \end{aligned}
   $$
   를 만족한다고 하자. 갈레르킨 방정식과 약한 해의 등식에서 $b(u, u, v)$를 $b(u, u, v) + q(u, v)$로, 에너지의 식에서 $\langle f, u \rangle$를 $\langle f, u \rangle - q(u, u)$로 바꾸면 (1)–(4)가 그대로 성립한다. 더하여 $f = 0$이고 $0 \le \mu < \nu$인 $\mu$가 있어 모든 $h \in V$에서 $-q(h, h) \le \mu\lVert \mathsf{D}h \rVert^2$이면, (2)의 $u$는 모든 $t \ge 0$에서
   $$
   \lVert u(t) \rVert \le e^{-(\nu - \mu)\lambda_1t}\lVert u_0 \rVert
   $$
   를 만족한다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with the frames (D) and (P), $(\mathcal{V}, V, H)$, $\lambda_k$, $e_k$, $c_k$, $P_K$ and the form $b$ as before; in (D), $\Omega$ is any nonempty bounded open set. Let $u_0 \in H$ and let $f : [0, \infty) \to \mathbf{L}^2(\Omega)^n$ be continuous.

1. (Galerkin equations) For each $m$ there is exactly one continuously differentiable $u_m : [0, \infty) \to H$ with values in the span of $e_1, \dots, e_m$, $u_m(0) = P_mu_0$ and $c_k(u_m)' = -\nu\lambda_kc_k(u_m) - b(u_m, u_m, e_k) + \langle f, e_k \rangle$ for $k \le m$. It satisfies $\frac12\lVert u_m(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u_m \rVert^2 = \frac12\lVert P_mu_0 \rVert^2 + \int_0^t\langle f, u_m \rangle$.
2. (Convergent subsequence) Let $(m_i)$ be strictly increasing. There are a subsequence $(w_j)$ of $(u_{m_i})$ and a Leray–Hopf weak solution $u$ on $[0, \infty)$ with initial velocity $u_0$ and force $f$ such that, for all $T > 0$ and $k$, $c_k(w_j) \to c_k(u)$ uniformly on $[0, T]$ and $\int_0^T\lVert w_j - u \rVert^2 \to 0$. The subsequence is determined by a rule written in terms of $(u_m)$ and $(m_i)$.
3. (Existence) Hence there is a Leray–Hopf weak solution on $[0, \infty)$; for a continuous force given on $[0, T]$ only, there is one on $[0, T]$. Uniqueness is not claimed.
4. (Energy inequality from other times) For $u$ of (2) there is a null set $S \subseteq (0, \infty)$ such that for $a \in [0, \infty) - S$ and $t \ge a$ we have $\frac12\lVert u(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}u \rVert^2 \le \frac12\lVert u(a) \rVert^2 + \int_a^t\langle f, u \rangle$. So $u(a + \cdot)$ is a Leray–Hopf weak solution with initial velocity $u(a)$ and force $f(a + \cdot)$.
5. (Exponential decay without force) If $f = 0$, then $u$ of (2) satisfies $\lVert u(t) \rVert \le e^{-\nu\lambda_1t}\lVert u_0 \rVert$.
6. (Additional linear term) Let $q : V \times V \to \mathbb{R}$ be bilinear with $|q(h, k)| \le A\lVert h \rVert\lVert \mathsf{D}k \rVert$ and $|q(h, k) + q(k, h)| \le 2A\lVert h \rVert\lVert k \rVert$. Then (1)–(4) hold with $b(u, u, v)$ replaced by $b(u, u, v) + q(u, v)$ in the equations and $\langle f, u \rangle$ by $\langle f, u \rangle - q(u, u)$ in the energy relations. If moreover $f = 0$ and $-q(h, h) \le \mu\lVert \mathsf{D}h \rVert^2$ for all $h \in V$ with $0 \le \mu < \nu$, then $u$ of (2) satisfies $\lVert u(t) \rVert \le e^{-(\nu - \mu)\lambda_1t}\lVert u_0 \rVert$.
:::

## 직관

흐름을 가장 느리게 사라지는 모양 $e_1, \dots, e_m$의 일차결합으로만 적기로 하면, 모르는 것은 시각의 함수 $m$개이고 방정식은 보통의 연립 미분방정식이 됩니다. 이 방정식의 해는 짧은 시간에는 늘 있습니다. 걱정할 일은 유한한 시각에 무한히 커지는 것인데, 비선형항이 에너지를 만들지 않으므로 그런 일은 없습니다.

$m$을 키우며 극한을 잡는 것이 나머지 일입니다. 에너지에서 나온 어림은 $m$과 관계없지만, 어림만으로는 비선형항의 극한을 잡을 수 없습니다. 좌표마다의 수렴과 소산의 어림을 합치면 속도 자신은 시각과 공간에서 제곱 평균으로 강하게 수렴합니다. 시험장이 매끄러우면 비선형항은 속도 두 개의 곱을 유계인 함수로 잰 것이므로 이 수렴으로 충분합니다. 기울기는 약하게만 수렴하므로 에너지는 등식에서 부등식으로 바뀝니다.

부분열을 잡을 때 "$k$마다 하나씩 고른다"고 말하지 않도록 주의했습니다. 좌표의 번호와 유리수인 시각의 짝을 한 줄로 늘어놓고, 그 순서대로 정해진 식을 써서 첨자열 하나를 얻습니다. 유리수인 시각에서 수렴하면 나머지 시각에서는 좌표가 급하게 변하지 못한다는 것에서 수렴이 따라옵니다.

(2)에서 부분열을 다르게 잡으면 다른 해를 얻을지도 모릅니다. $n = 2$이면 그럴 수 없다는 것을 증명할 수 있습니다. $n = 3$에서는 그럴 수 없다는 것도, 그런 일이 있다는 것도 이 강의에서 증명하지 않습니다.

(6)은 정상 흐름 둘레의 흔들림처럼 선형항이 더 있는 방정식을 위한 것입니다. 증명은 처음부터 그 항을 넣어 한 번만 합니다.

## 증명

:::idea
줄인 방정식은 다항식을 오른쪽에 둔 연립 상미분방정식이고, 에너지 등식에서 해가 유한한 시간에 달아나지 않는다는 것이 나온다. 좌표들이 동등연속이므로 유리수인 시각에서 수렴하는 부분열을 규칙으로 잡으면 충분하다. 강한 수렴으로 비선형항의 극한을 잡고, 에너지는 아래반연속으로 넘긴다.
:::

:::hint
$x \ge 0$이고 $0 < \varepsilon \le 1$이면 $x^{n/2} \le \varepsilon x^2 + \varepsilon^{-3}$입니다. 이것으로 비선형항의 시간 적분이 짧은 구간에서 작다는 것을 보이세요.
:::

:::hint
시험장 $J_\Omega\varphi$는 줄인 방정식에 바로 넣을 수 없습니다. $P_mJ_\Omega\varphi$를 넣고 차이를 어림하세요.
:::

:::hint
(4)에서는 거의 모든 시각 $a$에서 $\lVert w_j(a) \rVert \to \lVert u(a) \rVert$인 부분열을 찾으세요.
:::

:::proof
$q$를 처음부터 넣고 (6)의 꼴로 (1)–(4)를 증명한다. $q = 0$, $A = 0$으로 두면 (1)–(4)이다. $\kappa$와 $c_n$은 삼중선형 형식의 (1)의 수이다.

**1의 증명.** $d \in \mathbb{R}^m$에 대하여 $u_d = \sum_{k=1}^{m}d_ke_k$로 쓰고, $t < 0$에서는 $f(t) = f(0)$으로 둔다.
$$
\begin{aligned}
F_k(t, d) &= -\nu\lambda_kd_k - b(u_d, u_d, e_k) \\
&\quad - q(u_d, e_k) + \langle f(t), e_k \rangle
\end{aligned}
$$
로 정한 $F : \mathbb{R} \times \mathbb{R}^m \to \mathbb{R}^m$은 $d$의 다항식과 $t$의 연속함수의 합이므로 연속이다. 다항식 부분은 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (3)에 의해 국소 립시츠이고, $t$만의 함수를 더해도 그렇다. [[system-of-first-order-equations|연립 1계 미분방정식]] $d' = F(t, d)$, $d_k(0) = c_k(u_0)$의 [[maximal-solution|최대 해]]를 $d : J \to \mathbb{R}^m$이라 하고 $u_m = u_d$로 둔다. $c_k(u_m)$을 $k$째 식에 곱해 더하면 $b(u_m, u_m, u_m) = 0$이므로 $J$에서
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lVert u_m \rVert^2 = -\nu\lVert \mathsf{D}u_m \rVert^2 \\
&\quad - q(u_m, u_m) + \langle f, u_m \rangle \qquad (1')
\end{aligned}
$$
이다. $|q(u_m, u_m)| \le A\lVert u_m \rVert^2$이고
$$
\langle f, u_m \rangle \le \frac{\nu}{2}\lVert \mathsf{D}u_m \rVert^2 + \frac{1}{2\nu\lambda_1}\lVert f \rVert^2
$$
이므로 $e^{-2At}\lVert u_m \rVert^2$을 미분하면 $0 \le t$인 $t \in J$에서
$$
\begin{aligned}
&\lVert u_m(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}u_m \rVert^2\,ds \le e^{2At} \\
&\quad \cdot \Bigl(\lVert u_0 \rVert^2 + \frac{1}{\nu\lambda_1}\int_0^t\lVert f \rVert^2\,ds\Bigr) \quad (2')
\end{aligned}
$$
이다. $T > 0$이면 $[0, T] \cap J$에서 $|d(t)| = \lVert u_m(t) \rVert$는 유계이므로, [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)의 (ii)를 열린구간 $(-1, T)$로 제한한 방정식에 쓰면 $[0, T) \subseteq J$이다. $T$는 임의이므로 $[0, \infty) \subseteq J$이다. 해가 하나뿐이라는 것은 최대 해의 (2)이고, $(1')$을 적분하면 에너지 등식이다.

**2의 증명: 고른 어림.** $T > 0$을 고정하자. $(2')$에 의해 $m$과 관계없는 $R$, $M$이 있어 $[0, T]$에서 $\lVert u_m \rVert \le R$이고 $\int_0^T\lVert \mathsf{D}u_m \rVert^2 \le M$이다. $x \ge 0$이고 $0 < \varepsilon \le 1$이면 $x^{n/2} \le \varepsilon x^2 + \varepsilon^{-3}$이다. $\varepsilon x^{2 - n/2} \ge 1$이면 $x^{n/2} \le \varepsilon x^2$이고, 아니면 $x^{n/2} < \varepsilon^{-n/(4-n)} \le \varepsilon^{-3}$이기 때문이다. 삼중선형 형식의 (1)과 $\lVert \mathsf{D}e_k \rVert = \lambda_k^{1/2}$에 의해
$$
\begin{aligned}
&|b(u_m, u_m, e_k)| \\
&\ \le \lambda_k^{1/2}c_nR^{(4-n)/2}\lVert \mathsf{D}u_m \rVert^{n/2} \\
&\ \le \lambda_k^{1/2}c_nR^{(4-n)/2}\bigl(\varepsilon\lVert \mathsf{D}u_m \rVert^2 + \varepsilon^{-3}\bigr)
\end{aligned}
$$
이다. 그러므로 $k$, $T$마다 $m$과 관계없는 $C$가 있어, $m \ge k$, $0 \le s \le t \le T$와 $0 < \varepsilon \le 1$에서
$$
\begin{aligned}
&|c_k(u_m(t)) - c_k(u_m(s))| \\
&\quad \le C(\varepsilon + \varepsilon^{-3}(t - s)) \qquad (3')
\end{aligned}
$$
이다. $\varepsilon$을 먼저 작게, 그다음 $t - s$를 작게 하면 왼쪽은 $m$과 관계없이 작아진다.

**2의 증명: 부분열의 규칙.** $0$ 이상인 유리수 전체와 $\mathbb{N} \times \{r \in \mathbb{Q} : r \ge 0\}$은 가산 무한이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]], [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)) $l$을 $(k_l, r_l)$로 보내는 $\mathbb{N}$에서의 전단사 하나를 한 번 고정한다. $l$마다
$$
\alpha_l(i) = c_{k_l}(u_{m_i}(r_l))
$$
로 정한 실수열은 $(2')$에 의해 유계이다. [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)를 $(\alpha_l)$에 쓰면 이 함수만으로 정해지는 첨자열 $\varrho$가 있어 모든 $l$에서 $\alpha_l \circ \varrho$가 수렴한다. $w_j = u_{m_{\varrho(j)}}$로 둔다. $k$와 $T$를 고정하자. 모든 유리수 $r \in [0, T]$에서 $(c_k(w_j(r)))_j$는 수렴하고, $(3')$에 의해 이 함수들은 $[0, T]$에서 동등연속이다(번호가 $k$보다 작은 유한 개의 항은 빼고 생각한다). 양수 $\eta$에 대하여 시각의 차가 $\delta$ 이하이면 값의 차가 $\eta$ 이하인 $\delta > 0$을 잡고, $[0, T]$의 모든 점에서 거리가 $\delta$ 이하인 유리수를 유한 개 잡으면, 큰 $i$, $j$와 모든 $t \in [0, T]$에서 $|c_k(w_i(t)) - c_k(w_j(t))| \le 3\eta$이다. 그러므로 $c_k(w_j)$는 $[0, T]$에서 고르게 수렴한다.

[[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (4)와 (5)에 의해 $[0, T]$마다 극한 $u \in \mathcal{W}_T$가 있고 $\int_0^T\lVert w_j - u \rVert^2 \to 0$이다. 극한은 계수로 정해지므로 $T$가 달라도 겹치는 곳에서 같고, $u : [0, \infty) \to H$가 정해진다. $c_k(u(0)) = \lim c_k(w_j(0)) = c_k(u_0)$이므로 $u(0) = u_0$이다.

**2의 증명: 방정식.** $\varphi \in \mathcal{V}$, $v = J_\Omega\varphi$이고 $0 \le t \le T$라 하자. $w_j$의 번호를 $m$으로 쓰고 줄인 방정식에 $c_k(v)$를 곱해 $k \le m$에서 더한 뒤 적분하면
$$
\begin{aligned}
&\langle w_j(t), v \rangle - \langle P_mu_0, v \rangle \\
&\ = \int_0^t\bigl(-\nu\langle \mathsf{D}w_j, \mathsf{D}v \rangle - b(w_j, w_j, v) \\
&\qquad\quad - q(w_j, v) + \langle f, v \rangle\bigr)\,ds + E_j
\end{aligned}
$$
이다. 여기서 $\langle \mathsf{D}w_j, \mathsf{D}P_mv \rangle = \langle \mathsf{D}w_j, \mathsf{D}v \rangle$를 썼고, $z_m = v - P_mv$로 두면
$$
\begin{aligned}
&|E_j| \le \lVert \mathsf{D}z_m \rVert\int_0^T\bigl(\kappa\lVert \mathsf{D}w_j \rVert^2 \\
&\qquad + A\lVert w_j \rVert + \lambda_1^{-1/2}\lVert f \rVert\bigr)\,ds
\end{aligned}
$$
이므로 $E_j \to 0$이다. 항마다 극한을 잡는다.

- 왼쪽은 $\langle u(t), v \rangle - \langle u_0, v \rangle$로 수렴한다.
- $\int_0^t\langle \mathsf{D}w_j, \mathsf{D}P_Kv \rangle = \sum_{k \le K}\lambda_kc_k(v)\int_0^tc_k(w_j)$는 $u$의 것으로 수렴한다. $P_Kv$를 $v$로 바꾸는 오차는 $w_j$와 $u$ 모두에서 $(TM)^{1/2}\lVert \mathsf{D}(v - P_Kv) \rVert$ 이하이므로, $K$를 크게 잡으면 $\int_0^t\langle \mathsf{D}w_j, \mathsf{D}v \rangle \to \int_0^t\langle \mathsf{D}u, \mathsf{D}v \rangle$이다.
- 삼중선형 형식의 (6)에 의해 $b(h, h, v) = B_\varphi(h, h)$이고 $B_\varphi$는 $H$에서 유계인 쌍선형 형식이다. 약하게 연속이고 소산이 유한한 함수의 (5)에 의해 $\int_0^t|b(w_j, w_j, v) - b(u, u, v)| \to 0$이다.
- $|q(w_j, v) - q(u, v)| \le A\lVert w_j - u \rVert\lVert \mathsf{D}v \rVert$이므로 그 적분도 $0$으로 수렴한다.

그러므로 $u$는 약한 해의 등식을 만족한다.

**2의 증명: 에너지 부등식.** 먼저 $0 \le a \le t \le T$에서
$$
\begin{aligned}
&\int_a^tq(w_j, w_j) \to \int_a^tq(u, u), \\
&\int_a^t\langle f, w_j \rangle \to \int_a^t\langle f, u \rangle
\end{aligned} \qquad (4')
$$
이다. $q^s(h, k) = \frac12(q(h, k) + q(k, h))$로 두면 $q(h, h) = q^s(h, h)$이고
$$
\begin{aligned}
&|q(w_j, w_j) - q(u, u)| \\
&\ = |q^s(w_j - u, w_j + u)| \\
&\ \le 2AR\,\lVert w_j - u \rVert
\end{aligned}
$$
이기 때문이다. $w_j$의 에너지 등식에서 $j \to \infty$로 보낸다. 약하게 연속이고 소산이 유한한 함수의 (4)의 (i), (ii)에 의해 왼쪽의 두 항은 하극한을 잡을 때 $u$의 것보다 작아지지 않고, $\lVert P_mu_0 \rVert \to \lVert u_0 \rVert$이므로 $(4')$과 함께 $u$의 에너지 부등식을 얻는다.

**3의 증명.** $m_i = i$로 둔다. 힘이 $[0, T]$에서만 주어졌으면 $t > T$에서 $f(t) = f(T)$로 늘이고 해를 $[0, T]$로 제한한다.

**4의 증명.** $\varrho'(0) = 0$으로 두고, $\varrho'(l)$을 $\varrho'(l - 1)$보다 크고
$$
\int_0^l\lVert w_j - u \rVert^2\,ds \le 4^{-l}
$$
인 가장 작은 $j$라 하자. $h_l$을 $[0, l]$에서 $\lVert w_{\varrho'(l)} - u \rVert^2$, 그 밖에서 $0$인 함수라 하면 $\sum_l\int_{\mathbb{R}}h_l \le 1$이다. $h_l$의 표현은 약하게 연속이고 소산이 유한한 함수의 (3)의 (ii), (iii)에 의해 $l$마다 정해지므로, [[lebesgue-monotone-convergence-theorem|르베그 적분의 단조 수렴 정리]]의 (1)의 (iv)를 부분합에 쓰면 $\sum_lh_l(s)$가 수렴하지 않는 $s$ 전체는 영집합이다. 이것에서 $0$을 뺀 것을 $S$라 하자. $a \notin S$이면 $l \to \infty$일 때 $\lVert w_{\varrho'(l)}(a) \rVert \to \lVert u(a) \rVert$이다($a = 0$이면 처음부터 그렇다). $w_{\varrho'(l)}$의 에너지 등식을 $a$와 $t$에서 적어 빼면
$$
\begin{aligned}
&\tfrac12\lVert w(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}w \rVert^2 \\
&\ = \tfrac12\lVert w(a) \rVert^2 \\
&\quad + \int_a^t(\langle f, w \rangle - q(w, w))
\end{aligned}
$$
이고($w = w_{\varrho'(l)}$), 위와 같이 극한을 잡는다. 뒤의 말은 르레–호프 약한 해의 (2)와 이 부등식이다.

**5와 6의 증명.** (6)의 앞부분은 이미 보였다. 뒤의 가정에서 $(1')$과 $\lVert \mathsf{D}u_m \rVert^2 \ge \lambda_1\lVert u_m \rVert^2$에 의해
$$
\frac{d}{dt}\lVert u_m \rVert^2 \le -2(\nu - \mu)\lambda_1\lVert u_m \rVert^2
$$
이므로 $\lVert u_m(t) \rVert \le e^{-(\nu - \mu)\lambda_1t}\lVert u_0 \rVert$이다. 약하게 연속이고 소산이 유한한 함수의 (4)의 (i)에서 $u$도 그렇다. (5)는 $q = 0$, $\mu = 0$인 경우이다.
:::

## 예시와 반례

:::example[여덟 좌표로 줄인 평면의 흐름]
$n = 2$인 주기 상자에서 $m = 8$이면 $e_1, \dots, e_8$은 $|k|^2 \le 2$인 파동 전부입니다. 힘이 없고 흐름 함수가
$$
\begin{aligned}
\psi &= \alpha\cos x_1 + \beta\cos x_2 \\
&\quad + \gamma\sin x_1\sin x_2
\end{aligned}
$$
인 속도에서 시작하면 갈레르킨 근사는 늘 이 꼴이고, 계수는
$$
\begin{aligned}
\alpha' &= -\nu\alpha + \tfrac12\beta\gamma, \\
\beta' &= -\nu\beta - \tfrac12\alpha\gamma, \\
\gamma' &= -2\nu\gamma
\end{aligned}
$$
를 만족합니다. 그래서 $\gamma(t) = e^{-2\nu t}\gamma(0)$이고, 점 $(\alpha, \beta)$는 원점까지의 거리가 $e^{-\nu t}$배로 줄면서
$$
\theta(t) = \frac{\gamma(0)}{4\nu}(1 - e^{-2\nu t})
$$
만큼 시계 방향으로 돕니다. 비선형항은 에너지를 만들지 않고 두 파동 사이에서 주고받게만 합니다. 원래의 방정식에서는 $\cos x_1\cos 2x_2$처럼 $|k|^2 = 5$인 파동도 생기는데, $m = 8$인 근사는 그것을 버립니다. 그래서 이 식은 근사이고 진짜 해는 아닙니다.
:::

:::example[처음 속도가 하나의 고유함수일 때]
$n = 2$인 주기 상자에서 $u_0 = \sin x_2\,\mathbf{e}_1$이고 힘이 없다고 합니다($\mathbf{e}_1$은 첫째 표준기저벡터입니다). $u_0$은 고윳값이 $1$인 기저 벡터 하나의 상수배이고, 그 번호 이상인 모든 $m$에서 $u_m(t) = e^{-\nu t}u_0$입니다. 이 속도에서는 $(u \cdot \nabla)u = u_1\partial_1u = 0$이어서 비선형항이 사라지기 때문입니다. 이때 (2)의 $u$는 $e^{-\nu t}u_0$이고, $\lambda_1 = 1$이므로 (5)의 부등식에서 등호가 성립합니다.
:::

:::counterexample[처음 속도가 약하게만 수렴하면]
주기 상자에서 $z_m(x, t) = e^{-\nu m^2t}\sin mx_2\,\mathbf{e}_1$은 모두 정확한 해이고 $\lVert z_m(0) \rVert^2 = 2\pi^2$입니다($n = 2$). $m \to \infty$일 때 $z_m(0)$은 $0$으로 약하게 수렴하지만 강하게 수렴하지 않습니다. 에너지 등식의 오른쪽은 모두 $\pi^2$인데, 극한인 $u = 0$의 에너지 부등식의 오른쪽은 $0$이어야 합니다. 증명에서 오른쪽의 극한이 $\frac12\lVert u_0 \rVert^2$이 된 것은 $P_mu_0$이 $u_0$으로 강하게 수렴하기 때문입니다.
:::

:::remark[무엇을 말하지 않는가]
이 정리는 해가 하나뿐이라거나 매끄럽다고 말하지 않습니다. (4)와 (5)는 이렇게 만든 해에 대한 것이고, 모든 르레–호프 약한 해가 만족한다고 말하지 않습니다.

$n = 3$이고 힘이 없을 때의 두 물음은 따로 보아야 합니다. 매끄러운 처음 속도의 해가 언제까지나 매끄러운지는 풀리지 않은 문제입니다. 르레–호프 약한 해가 처음 속도만으로 정해지는지에 대해서는 아니라는 주장이 나와 있습니다. 2025년에 Hou, Wang, Yang 은 전체 공간 $\mathbb{R}^3$에서 같은 처음 속도를 갖는 르레–호프 약한 해가 무한히 많은 예가 있다는 컴퓨터 보조 증명을 프리프린트(arXiv:2509.25116)로 발표했습니다. 그 처음 속도는 콤팩트 집합 밖에서 $0$이고 원점을 뺀 곳에서 매끄럽습니다. 이 사이트는 그 증명을 확인하지 않았고, 유일하다는 것도 유일하지 않다는 것도 증명하지 않습니다. 그 글의 공간은 이 항목의 유계 영역이나 주기 상자가 아닙니다.
:::

## 확인 질문

:::check[줄인 방정식의 해가 유한한 시각에 무한히 커지지 않는 까닭은 무엇인가?]
$u_m$ 자신을 시험장으로 쓰면 $b(u_m, u_m, u_m) = 0$이므로, 2차식인 비선형항이 $\lVert u_m \rVert^2$의 변화에 이바지하지 않기 때문입니다. 남는 것은 점성과 힘이고, 둘만으로는 유한한 시각에 무한히 커질 수 없습니다.
:::

:::check[비선형항의 극한에서 시험장을 먼저 매끄러운 φ 로 잡은 까닭은 무엇인가?]
$\varphi$가 매끄러우면 $b(u, u, J_\Omega\varphi)$는 $\lVert u \rVert$만으로 눌리는 쌍선형 형식이고, $\int\lVert w_j - u \rVert^2 \to 0$만으로 극한을 잡을 수 있기 때문입니다. $V$의 시험장에서는 기울기의 강한 수렴이 필요해 보입니다. 일반 시험장은 극한을 잡은 다음에 조밀성으로 다룹니다.
:::

:::check[에너지 등식이 극한에서 부등식이 되는 항은 어느 것인가?]
왼쪽의 두 항입니다. $\lVert u(t) \rVert$와 $\int\lVert \mathsf{D}u \rVert^2$은 약한 극한에서 작아질 수 있습니다. 오른쪽은 $\int_0^T\lVert w_j - u \rVert \to 0$에서 수렴합니다.
:::
