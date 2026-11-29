---
title: 이상적분의 치환
title_en: Change of Variables in Improper Integrals
aliases: [이상적분의 치환적분, change of variables for improper integrals, substitution in improper integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 연속미분가능하고 순증가인 함수 φ 가 [c, d) 의 시작점을 a 로 보내고 끝에서 b 로 가면 φ 는 [c, d) 를 [a, b) 위로 보내고, 연속함수 f 의 a 부터 b 까지의 이상적분과 f(φ(t))φ′(t) 의 c 부터 d 까지의 이상적분은 함께 수렴하며 값이 같다. 무한대로 발산하는 것도 함께이다. 순감소인 φ, 왼쪽 끝과 양 끝이 이상인 적분의 판, 기울기가 양수이거나 음수인 일차 치환의 꼴도 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, unbounded-interval-notation, real-valued-function, image-and-preimage, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, intermediate-value-theorem, derivative, derivative-and-monotonicity, continuously-differentiable, natural-logarithm, exponential-function, real-power, oriented-integral, linearity-of-the-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, improper-integral, properties-of-improper-integrals, improper-integral-on-open-interval, p-integrals]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 소절 Change of Variable in an Improper Integral, Theorem 3.4.13 과 그 앞 문단, trench_real_analysis.tex:11898–11925; Example 3.4.16, 3.4.17, tex:11926–11957; 연습문제 3.4.9 (e), tex:12056–12068; 연습문제 3.4.10, tex:12069–12077; 연습문제 3.4.4 (c), tex:11986–12008"
    checked: original
    note: "출처의 Theorem 3.4.13(tex:11906–11925)은 φ 가 단조이고 φ′ 이 반열린구간 I = [c, d) 또는 (c, d] 에서 국소 적분가능하며 x = φ(t) 가 I 를 J = [a, b) 또는 (a, b] 위로 보내고 f 가 J 에서 국소 적분가능하면 ∫_a^b f(x) dx 와 ∫_c^d f(φ(t))|φ′(t)| dt 가 함께 수렴하거나 발산하고 수렴하면 같은 값이라고 진술하고, 열린구간의 판도 덧붙인다. 바로 앞 문단(tex:11898–11904)은 이것이 Theorem 3.3.18 과 Definition 3.4.1–3.4.3 에서 나온다고 적고 '증명은 생략한다(We omit the proof)'고 적는다. 이 사이트의 치환적분(change-of-variables)은 f 가 연속이고 치환하는 함수가 연속미분가능할 때만 있으므로, 이 항목은 출처보다 좁게 f 연속, φ 연속미분가능·순단조로 진술한다. 또 출처는 φ 가 I 를 J 위로 보낸다는 것을 가정하는데, 이 항목은 φ(c) 와 끝에서의 극한을 가정하고 φ(I) = J 를 사잇값 정리로 증명한다. 열린구간의 판은 (5)이고, 한 점에서 나누어 (1)과 왼쪽 끝 판 (4)를 잇는다. 확인 질문 '역수의 제곱으로 바꾸어 0 부터 1 까지의 x 의 −1/2 제곱의 이상적분을 구하면 무엇이 되는가?'는 출처 Example 3.4.17(tex:11942–11957)의 치환 φ(t) = 1/t 와 같은 발상이다([1, ∞) 를 (0, 1] 위로 보내는 감소하는 치환으로 0 근처의 이상적분을 무한대까지의 이상적분으로 바꾼다). 예시 '지수함수로 바꾸는 로그가 든 적분'의 두 적분은 출처 연습문제 3.4.9 (e)(tex:12056–12068, ∫_1^∞ dx/(x(log x)^p) 가 수렴하는 p)의 p = 2, p = 1 인 경우와 같은 함수(아래 끝만 다르다)이고, 연습문제 3.4.10 은 그것을 반복로그로 넓힌다. 확인 질문 '일차 치환으로 0 부터 무한대까지 exp(−3t) 의 이상적분을 exp(−x) 의 이상적분과 견주면 무엇을 얻는가?'의 적분은 연습문제 3.4.4 (c)(tex:11986–12008, ∫_0^∞ e^{−px} dx)에서 p = 3 인 경우이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 끝에서 수렴한다·무한대로 발산한다는 것과 이상적분이 무한대로 발산한다는 것은 [[improper-integral|이상적분]]의 것이며, $b$, $d$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이다. 연속미분가능은 [[continuously-differentiable]], 순증가·순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]], 연속은 [[continuous-function]], 상 $\varphi(I)$는 [[image-and-preimage]]의 것이다. (1)–(3)에서 $a$, $c$는 실수이고, $d$는 $c$보다 큰 실수이거나 $\infty$이며, $I = [c, d)$이다. (4)–(7)은 각 번호에서 $a$, $b$, $c$, $d$, $I$, $J$를 다시 정한다.

1. (순증가하는 치환) $b$가 $a$보다 큰 실수이거나 $\infty$이고 $J = [a, b)$라 하자. $\varphi : I \to \mathbb{R}$가 연속미분가능하고 순증가이며 $\varphi(c) = a$이고, $b$가 실수이면 $\varphi$가 $I$의 오른쪽 끝에서 $b$로 수렴하고, $b$가 $\infty$이면 $\varphi$가 $I$의 오른쪽 끝에서 $\infty$로 발산한다고 하자. 그러면 $\varphi(I) = J$이다. $f : J \to \mathbb{R}$가 연속함수이면 $t$에서의 값이 $f(\varphi(t))\,\varphi'(t)$인 함수 $I \to \mathbb{R}$는 연속함수이고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$가 수렴할 때이며, 이때
   $$
   \int_a^b f = \int_c^d f(\varphi(t))\,\varphi'(t)\,dt
   $$
   이다. 또 한쪽이 $\infty$($-\infty$)로 발산하는 것은 정확히 다른 쪽이 $\infty$($-\infty$)로 발산할 때이다.
2. (순감소하는 치환) $b$가 실수이고, $a$가 $b$보다 작은 실수이거나 $-\infty$이며 $J = (a, b]$라 하자. $\varphi : I \to \mathbb{R}$가 연속미분가능하고 순감소이며 $\varphi(c) = b$이고, $a$가 실수이면 $\varphi$가 $I$의 오른쪽 끝에서 $a$로 수렴하고, $a$가 $-\infty$이면 $\varphi$가 $I$의 오른쪽 끝에서 $-\infty$로 발산한다고 하자. 그러면 $\varphi(I) = J$이다. $f : J \to \mathbb{R}$가 연속함수이면 $t$에서의 값이 $f(\varphi(t))\,(-\varphi'(t))$인 함수 $I \to \mathbb{R}$는 연속함수이고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d f(\varphi(t))\,(-\varphi'(t))\,dt$가 수렴할 때이며, 이때 두 값은 같다. $\infty$($-\infty$)로의 발산도 함께이다.
3. (일차 치환) $m$이 양의 실수이고 $k$가 실수이며, $b$가 $a$보다 큰 실수이거나 $\infty$이고 $J = [a, b)$, $f : J \to \mathbb{R}$가 연속함수라 하자. $c = (a - k)/m$이고, $d$는 $b$가 실수이면 $(b - k)/m$, $b$가 $\infty$이면 $\infty$라 하자. 그러면 $I$의 모든 $t$에서 $mt + k \in J$이고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d f(mt + k)\,dt$가 수렴할 때이며, 이때
   $$
   \int_a^b f = m \int_c^d f(mt + k)\,dt
   $$
   이다.
4. (왼쪽 끝 판) 이 번호에서는 $d$, $b$가 실수이고, $c$는 $d$보다 작은 실수이거나 $-\infty$, $a$는 $b$보다 작은 실수이거나 $-\infty$이며, $I = (c, d]$, $J = (a, b]$이다. $\varphi : I \to \mathbb{R}$가 연속미분가능하고 순증가이며 $\varphi(d) = b$이고, $a$가 실수이면 $\varphi$가 $I$의 왼쪽 끝에서 $a$로 수렴하고, $a$가 $-\infty$이면 $I$의 왼쪽 끝에서 $-\infty$로 발산한다고 하자. 그러면 $\varphi(I) = J$이고, 연속함수 $f : J \to \mathbb{R}$에 대하여 $\int_a^b f$와 $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$는 함께 수렴하거나 함께 수렴하지 않으며, 수렴하면 값이 같다. $\infty$($-\infty$)로의 발산도 함께이다.
5. (양 끝 판) 이 번호에서는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 네 경우를 한 번에 쓰는 약속을 $I = (c, d)$와 $J = (a, b)$에 쓴다($c$, $a$는 실수이거나 $-\infty$, $d$, $b$는 실수이거나 $\infty$). $\varphi : I \to \mathbb{R}$가 연속미분가능하고 순증가이며, $\varphi$가 $I$의 왼쪽 끝에서 $a$로 수렴하고($a$가 $-\infty$이면 $-\infty$로 발산하고) $I$의 오른쪽 끝에서 $b$로 수렴한다고($b$가 $\infty$이면 $\infty$로 발산한다고) 하자. 그러면 $\varphi(I) = J$이고, 연속함수 $f : J \to \mathbb{R}$에 대하여 양 끝이 이상인 적분 $\int_a^b f$와 $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$는 함께 수렴하거나 함께 수렴하지 않으며, 수렴하면 값이 같다.
6. (기울기가 음수인 일차 치환) 이 번호에서는 $b$가 실수이고 $a$는 $b$보다 작은 실수이거나 $-\infty$이며 $J = (a, b]$이다. $m$이 음의 실수이고 $k$가 실수이며 $f : J \to \mathbb{R}$가 연속함수라 하자. $c = (b - k)/m$이고, $d$는 $a$가 실수이면 $(a - k)/m$, $a$가 $-\infty$이면 $\infty$라 하고 $I = [c, d)$라 하자. 그러면 $I$의 모든 $t$에서 $mt + k \in J$이고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d f(mt + k)\,dt$가 수렴할 때이며, 이때 $\int_a^b f = (-m)\int_c^d f(mt + k)\,dt$이다.
7. (양 끝 판의 일차 치환) $J = (a, b)$는 (5)의 약속대로이고 $f : J \to \mathbb{R}$가 연속함수이며, $m$이 양의 실수이고 $k$가 실수라 하자. $c$는 $a$가 실수이면 $(a - k)/m$, $-\infty$이면 $-\infty$이고, $d$는 $b$가 실수이면 $(b - k)/m$, $\infty$이면 $\infty$라 하고 $I = (c, d)$라 하자. 그러면 $I$의 모든 $t$에서 $mt + k \in J$이고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d f(mt + k)\,dt$가 수렴할 때이며, 이때 $\int_a^b f = m\int_c^d f(mt + k)\,dt$이다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals, convergence and divergence to infinity at an end of an interval, and divergence of improper integrals to infinity are as in [[improper-integral]]; the convention of writing $\infty$ in the places of $b$, $d$ is as in [[properties-of-improper-integrals]]. Continuous differentiability is as in [[continuously-differentiable]], strictly increasing and decreasing as in [[derivative-and-monotonicity]], continuity as in [[continuous-function]], and the image $\varphi(I)$ as in [[image-and-preimage]]. In (1)–(3), $a$ and $c$ are real numbers, $d$ is a real number greater than $c$ or $\infty$, and $I = [c, d)$. Items (4)–(7) set $a$, $b$, $c$, $d$, $I$, $J$ anew.

1. (Strictly increasing substitution) Let $b$ be a real number greater than $a$ or $\infty$, and $J = [a, b)$. Suppose $\varphi : I \to \mathbb{R}$ is continuously differentiable and strictly increasing, $\varphi(c) = a$, and $\varphi$ converges to $b$ at the right end of $I$ if $b$ is real, and diverges to $\infty$ at the right end of $I$ if $b$ is $\infty$. Then $\varphi(I) = J$. If $f : J \to \mathbb{R}$ is continuous, then the function $I \to \mathbb{R}$ whose value at $t$ is $f(\varphi(t))\,\varphi'(t)$ is continuous, $\int_a^b f$ converges exactly when $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$ converges, and in that case
   $$
   \int_a^b f = \int_c^d f(\varphi(t))\,\varphi'(t)\,dt.
   $$
   Moreover, one diverges to $\infty$ ($-\infty$) exactly when the other diverges to $\infty$ ($-\infty$).
2. (Strictly decreasing substitution) Let $b$ be real, $a$ a real number less than $b$ or $-\infty$, and $J = (a, b]$. Suppose $\varphi : I \to \mathbb{R}$ is continuously differentiable and strictly decreasing, $\varphi(c) = b$, and $\varphi$ converges to $a$ at the right end of $I$ if $a$ is real, and diverges to $-\infty$ at the right end of $I$ if $a$ is $-\infty$. Then $\varphi(I) = J$. If $f : J \to \mathbb{R}$ is continuous, then the function $I \to \mathbb{R}$ whose value at $t$ is $f(\varphi(t))\,(-\varphi'(t))$ is continuous, $\int_a^b f$ converges exactly when $\int_c^d f(\varphi(t))\,(-\varphi'(t))\,dt$ converges, and then the two values are equal. Divergence to $\infty$ ($-\infty$) also happens together.
3. (Linear substitution) Let $m$ be a positive real, $k$ a real number, $b$ a real number greater than $a$ or $\infty$, $J = [a, b)$, and $f : J \to \mathbb{R}$ continuous. Let $c = (a - k)/m$, and let $d$ be $(b - k)/m$ if $b$ is real and $\infty$ if $b$ is $\infty$. Then $mt + k \in J$ for every $t$ in $I$, $\int_a^b f$ converges exactly when $\int_c^d f(mt + k)\,dt$ converges, and in that case
   $$
   \int_a^b f = m \int_c^d f(mt + k)\,dt.
   $$
4. (Left-end version) In this item $d$, $b$ are real, $c$ is a real number less than $d$ or $-\infty$, $a$ is a real number less than $b$ or $-\infty$, $I = (c, d]$ and $J = (a, b]$. Suppose $\varphi : I \to \mathbb{R}$ is continuously differentiable and strictly increasing, $\varphi(d) = b$, and $\varphi$ converges to $a$ at the left end of $I$ if $a$ is real and diverges to $-\infty$ there if $a$ is $-\infty$. Then $\varphi(I) = J$, and for a continuous $f : J \to \mathbb{R}$ the integrals $\int_a^b f$ and $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$ converge together or not at all, with equal values when they converge. Divergence to $\infty$ ($-\infty$) also happens together.
5. (Both-ends version) In this item the convention of [[improper-integral-on-open-interval]] for writing four cases at once is used for $I = (c, d)$ and $J = (a, b)$ ($c$, $a$ real or $-\infty$; $d$, $b$ real or $\infty$). Suppose $\varphi : I \to \mathbb{R}$ is continuously differentiable and strictly increasing, converges to $a$ at the left end of $I$ (diverges to $-\infty$ if $a$ is $-\infty$) and converges to $b$ at the right end of $I$ (diverges to $\infty$ if $b$ is $\infty$). Then $\varphi(I) = J$, and for a continuous $f : J \to \mathbb{R}$ the improper integrals at both ends $\int_a^b f$ and $\int_c^d f(\varphi(t))\,\varphi'(t)\,dt$ converge together or not at all, with equal values when they converge.
6. (Linear substitution with negative slope) In this item $b$ is real, $a$ is a real number less than $b$ or $-\infty$, and $J = (a, b]$. Let $m$ be a negative real, $k$ a real number, and $f : J \to \mathbb{R}$ continuous. Let $c = (b - k)/m$, let $d$ be $(a - k)/m$ if $a$ is real and $\infty$ if $a$ is $-\infty$, and $I = [c, d)$. Then $mt + k \in J$ for every $t$ in $I$, $\int_a^b f$ converges exactly when $\int_c^d f(mt + k)\,dt$ converges, and then $\int_a^b f = (-m)\int_c^d f(mt + k)\,dt$.
7. (Linear substitution at both ends) Let $J = (a, b)$ follow the convention of (5), $f : J \to \mathbb{R}$ be continuous, $m$ a positive real and $k$ a real number. Let $c$ be $(a - k)/m$ if $a$ is real and $-\infty$ if $a$ is $-\infty$, let $d$ be $(b - k)/m$ if $b$ is real and $\infty$ if $b$ is $\infty$, and $I = (c, d)$. Then $mt + k \in J$ for every $t$ in $I$, $\int_a^b f$ converges exactly when $\int_c^d f(mt + k)\,dt$ converges, and then $\int_a^b f = m\int_c^d f(mt + k)\,dt$.
:::

## 직관

닫힌구간의 [[change-of-variables|치환적분]]은 $\int_c^s f(\varphi(t))\,\varphi'(t)\,dt = \int_a^{\varphi(s)} f$를 줍니다. $s$가 $I$의 끝으로 가면 $\varphi(s)$가 $J$의 끝으로 가므로, 왼쪽이 모이는 것과 오른쪽이 모이는 것이 같아집니다. 자로 잰 길이를 다른 눈금의 자로 다시 재는 것에 비유하면, 눈금 사이의 간격이 $\varphi'$이고, 두 자의 끝이 서로 맞아야(끝에서 $b$로 간다는 가정) 같은 길이를 잽니다. 비유가 맞지 않는 곳은, 여기서는 자의 끝이 무한히 멀 수도 있다는 것입니다.

$\varphi$가 순증가여서 $s$가 클수록 $\varphi(s)$도 크고, 그래서 "$t$가 어떤 점 이상"과 "$\varphi(t)$가 어떤 점 이상"이 서로 바뀝니다. $\varphi$가 $J$의 끝까지 가지 않으면 이 바꿈이 깨질 수 있습니다(아래 반례).

## 증명

:::idea
$s \in I$마다 닫힌구간의 치환적분으로 $\int_c^s f(\varphi(t))\,\varphi'(t)\,dt = F(\varphi(s))$이다($F(y) = \int_a^y f$). $\varphi$가 순증가이고 $J$ 위로 가므로, $J$의 점 $r$ 이상인 $y$는 $I$의 어떤 점 이상인 $s$의 $\varphi(s)$로 쓰이고 그 거꾸로도 같다.
:::

:::hint
$\varphi(I) \subseteq J$에서 $\varphi(t) < b$는 귀류로 보입니다: $\varphi(t_0) \ge b$이면 $t_0$보다 큰 $t$에서 $\varphi(t)$가 $b$보다 한 양수만큼 크게 머뭅니다.
:::

:::proof
"이상적분 (2)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호이다. $I = [c, d)$는 [[interval]]의 (1) 또는 [[unbounded-interval-notation]]의 (1)에 의해 구간이고, 이상적분 (2)의 (i), (ii)에 의해 최댓값을 갖지 않는다. $J$도 같다. 연속미분가능한 함수는 [[continuously-differentiable]]의 (1)에 의해 연속함수이다.

**1의 증명.** 상. $t \in I$이면 $c \le t$이고, $\varphi$가 순증가이므로 $t = c$이면 $\varphi(t) = a$, $c < t$이면 $a < \varphi(t)$이다. 곧 $a \le \varphi(t)$이다. $b$가 실수일 때 $\varphi(t) < b$임을 보이자. $b \le \varphi(t_0)$인 $t_0 \in I$가 있다고 하면, $t_0$은 $I$의 최댓값이 아니므로 $t_0 < t_1$인 $t_1 \in I$가 있고(최댓값의 정의와 순서 성질 (1)의 (iii)) $b \le \varphi(t_0) < \varphi(t_1)$이다. $\varepsilon = \varphi(t_1) - b$는 양수이고, 가정에 의해 $r \in I$가 있어 $r \le t$인 $t \in I$에서 $|\varphi(t) - b| < \varepsilon$이다. $t = \max\{r, t_1\}$로 두면(절댓값 (10)) $t \in I$, $r \le t$, $t_1 \le t$이므로 $\varphi(t_1) \le \varphi(t)$이고 $\varphi(t) - b \ge \varepsilon$이어서 [[absolute-value|절댓값]]의 (7)과 순서 성질 (1)의 (i)에 의해 모순이다. 따라서 $\varphi(I) \subseteq J$이다.

거꾸로 $y \in J$라 하자. $y = a$이면 $y = \varphi(c)$이다. $a < y$라 하자. $b$가 실수이면 $\varepsilon = b - y$가 양수이므로 가정의 $r \in I$로 $|\varphi(r) - b| < b - y$이고 [[absolute-value|절댓값]]의 (8)에 의해 $y < \varphi(r)$이다. $b$가 $\infty$이면 $M = y$에 대한 가정의 $r \in I$로 $y < \varphi(r)$이다. 어느 쪽이든 $\varphi(c) = a < y < \varphi(r)$이므로 $c \ne r$이고 $c \le r$에서 $c < r$이며, $[c, r] \subseteq I$이다([[interval]]의 (4)). $\varphi$는 $[c, r]$에서 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (1)에 의해 $\varphi(t) = y$인 $t \in (c, r)$가 있다. 따라서 $J \subseteq \varphi(I)$이고 $\varphi(I) = J$이다.

적분. 이제 $\varphi$를 $\varphi : I \to J$로 선언하고 $h(t) = f(\varphi(t))\,\varphi'(t)$로 두면, [[composition-of-continuous-functions|연속함수의 합성]]의 (2), (3)과 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 $h$는 연속함수이고 이상적분 (1)의 (iii)에 의해 국소 적분가능하다. $f$도 그렇다. $F(y) = \int_a^y f$($y \in J$), $H(s) = \int_c^s h$($s \in I$)로 두자. $c < s$인 $s \in I$에서 $\varphi|_{[c, s]}$는 [[continuously-differentiable]]의 (2)에 의해 연속미분가능하고 그 값은 $J$에 드므로, [[change-of-variables|치환적분]]의 (2)를 구간 $J$와 $f$에 쓰면
$$
\begin{aligned}
H(s) &= \int_c^s f(\varphi(t))\,\varphi'(t)\,dt \\
&= \int_{\varphi(c)}^{\varphi(s)} f = F(\varphi(s))
\end{aligned}
$$
이다([[oriented-integral]]의 (5)로 $\varphi|_{[c, s]}$와 $\varphi$의 값을 바꾼다). $s = c$이면 두 쪽이 모두 $0$이다. 곧 $I$의 모든 $s$에서 $H(s) = F(\varphi(s))$이다.

$F$가 $J$의 오른쪽 끝에서 $L$로 수렴한다고 하고 양수 $\varepsilon$에 대한 $r \in J$를 두자. $\varphi(I) = J$이므로 $\varphi(r') = r$인 $r' \in I$가 있다. $r' \le s$인 $s \in I$에서 $\varphi$가 순증가이므로 $r = \varphi(r') \le \varphi(s)$이고, $\varphi(s) \in J$이므로 $|H(s) - L| = |F(\varphi(s)) - L| < \varepsilon$이다. 따라서 $H$는 $I$의 오른쪽 끝에서 $L$로 수렴한다. 거꾸로 $H$가 $I$의 오른쪽 끝에서 $L$로 수렴하고 양수 $\varepsilon$에 대한 $r \in I$가 있다고 하자. $y \in J$이고 $\varphi(r) \le y$이면 $y = \varphi(s)$인 $s \in I$가 있고, $s < r$이면 $\varphi(s) < \varphi(r) \le y = \varphi(s)$가 되어 모순이므로 $r \le s$이다(순서 성질 (1)의 (iii)). 따라서 $|F(y) - L| = |H(s) - L| < \varepsilon$이고, $F$는 $J$의 오른쪽 끝에서 $L$로 수렴한다. 이상적분의 정의에 의해 두 이상적분은 함께 수렴하고 값이 같다. $\infty$($-\infty$)로의 발산은 위의 두 문단에서 "$|\cdot - L| < \varepsilon$"을 실수 $M$마다 "$M < \cdot$"("$\cdot < M$")로 바꾸어 같은 $r'$, 같은 $r$로 보인다.

**2의 증명.** 상. $t \in I$이면 $c \le t$이고 $\varphi$가 순감소이므로 $\varphi(t) \le \varphi(c) = b$이다. $a$가 실수일 때 $a < \varphi(t)$임을 보이자. $\varphi(t_0) \le a$인 $t_0 \in I$가 있으면 $t_0 < t_1$인 $t_1 \in I$에서 $\varphi(t_1) < \varphi(t_0) \le a$이고, $\varepsilon = a - \varphi(t_1)$에 대한 가정의 $r$로 $t = \max\{r, t_1\}$에서 $\varphi(t) \le \varphi(t_1)$이므로 $a - \varphi(t) \ge \varepsilon$이 되어 모순이다. 거꾸로 $y \in J$이고 $y < b$이면, $a$가 실수일 때 $\varepsilon = y - a$에 대한 $r$로 $|\varphi(r) - a| < y - a$에서 $\varphi(r) < y$이고, $a$가 $-\infty$일 때 $M = y$에 대한 $r$로 $\varphi(r) < y$이다. $\varphi(r) < y < b = \varphi(c)$이므로 $c < r$이고 사잇값 정리로 $\varphi(t) = y$인 $t \in (c, r)$가 있다. $y = b$이면 $y = \varphi(c)$이다. 따라서 $\varphi(I) = J$이다.

적분. $h(t) = f(\varphi(t))(-\varphi'(t))$는 1의 증명과 같이 연속함수이고 국소 적분가능하다. $G(y) = \int_y^b f$($y \in J$), $H(s) = \int_c^s h$로 두면, $c < s$인 $s$에서 [[linearity-of-the-integral|적분의 선형성]]의 (6), 치환적분의 (2), [[oriented-integral]]의 (1)에 의해
$$
\begin{aligned}
H(s) &= -\int_c^s f(\varphi(t))\,\varphi'(t)\,dt \\
&= -\int_{b}^{\varphi(s)} f \\
&= \int_{\varphi(s)}^{b} f = G(\varphi(s))
\end{aligned}
$$
이고, $s = c$이면 두 쪽이 $0$이다. $G$가 $J$의 왼쪽 끝에서 $L$로 수렴하고 양수 $\varepsilon$에 대한 $r \in J$가 있으면, $\varphi(r') = r$인 $r' \in I$를 잡아 $r' \le s$에서 $\varphi(s) \le \varphi(r') = r$이므로 $|H(s) - L| = |G(\varphi(s)) - L| < \varepsilon$이다. 거꾸로 $H$가 $I$의 오른쪽 끝에서 $L$로 수렴하고 $r \in I$가 있으면, $y \in J$이고 $y \le \varphi(r)$일 때 $y = \varphi(s)$인 $s \in I$에서 $s < r$이면 $\varphi(r) < \varphi(s) = y$가 되어 모순이므로 $r \le s$이고, $|G(y) - L| = |H(s) - L| < \varepsilon$이다. 발산도 1의 증명과 같은 바꿈으로 보인다.

**3의 증명.** $\varphi(t) = mt + k$로 정한 $\varphi : I \to \mathbb{R}$를 쓴다. [[continuously-differentiable]]의 (4)에 의해 $\varphi$는 연속미분가능하고 $\varphi' = m$이며, $0 < m$이므로 $t < t'$에서 $mt < mt'$이어서(순서 성질 (4)의 (i), (2)의 (ii)) 순증가이다. $\varphi(c) = m(a - k)/m + k = a$이다. $b$가 실수이면 $a < b$에서 $c < d$이고, $t \in I$에서 $|\varphi(t) - b| = m(d - t)$이다. 양수 $\varepsilon$에 대하여 $r = \max\{c, d - \varepsilon(2m)^{-1}\}$로 두면 $r \in I$이고, $r \le t < d$에서 $0 < d - t \le \varepsilon(2m)^{-1}$이므로 $m(d - t) \le \varepsilon/2 < \varepsilon$이다. $b$가 $\infty$이면 실수 $M$에 대하여 $r = \max\{c, (M - k)/m + 1\}$로 두면 $r \le t$에서 $M + m \le mt + k$이어서 $M < \varphi(t)$이다. 따라서 (1)의 가정이 성립하고 $\varphi(I) = J$이며, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d m f(mt + k)\,dt$가 수렴할 때이고 두 값은 같다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)을 상수 $m$과 $m^{-1}$에 쓰면 $\int_c^d m f(mt + k)\,dt$가 수렴하는 것은 정확히 $\int_c^d f(mt + k)\,dt$가 수렴할 때이고 앞의 것은 뒤의 것의 $m$배이다.

**4의 증명.** 상. $t \in I$이면 $t \le d$이므로 $\varphi(t) \le \varphi(d) = b$이다. $a$가 실수이고 $\varphi(t_0) \le a$인 $t_0 \in I$가 있다고 하면, $I$는 최솟값을 갖지 않으므로(이상적분 (2)의 (iv)) $t_1 < t_0$인 $t_1 \in I$가 있고 $\varphi(t_1) < \varphi(t_0) \le a$이다. $\varepsilon = a - \varphi(t_1)$에 대한 가정의 $r \in I$로 $t = \min\{r, t_1\}$을 잡으면 $t \le r$이고 $\varphi(t) \le \varphi(t_1)$이므로 $a - \varphi(t) \ge \varepsilon$이 되어 [[absolute-value|절댓값]]의 (7)과 모순이다. 따라서 $\varphi(I) \subseteq J$이다. 거꾸로 $y \in J$이고 $y < b$이면, $a$가 실수일 때 $\varepsilon = y - a$에 대한 $r$로 $\varphi(r) < y$이고, $a$가 $-\infty$일 때 $M = y$에 대한 $r$로 $\varphi(r) < y$이다. $\varphi(r) < y < b = \varphi(d)$이므로 $r < d$이고, 사잇값 정리로 $\varphi(t) = y$인 $t \in (r, d)$가 있다. $y = b$이면 $y = \varphi(d)$이다.

적분. $h(t) = f(\varphi(t))\varphi'(t)$는 1의 증명과 같이 연속함수이고 국소 적분가능하다. $G(y) = \int_y^b f$($y \in J$), $H(s) = \int_s^d h$($s \in I$)로 두면, $s < d$에서 치환적분의 (2)를 $\varphi|_{[s, d]}$에 써서 $H(s) = \int_{\varphi(s)}^{\varphi(d)} f = G(\varphi(s))$이고, $s = d$이면 두 쪽이 $0$이다. $G$가 $J$의 왼쪽 끝에서 $L$로 수렴하고 양수 $\varepsilon$에 대한 $r \in J$가 있으면, $\varphi(r') = r$인 $r' \in I$를 잡아 $s \le r'$에서 $\varphi(s) \le r$이므로 $|H(s) - L| = |G(\varphi(s)) - L| < \varepsilon$이다. 거꾸로 $H$가 $I$의 왼쪽 끝에서 $L$로 수렴하고 $r \in I$가 있으면, $y \in J$이고 $y \le \varphi(r)$일 때 $y = \varphi(s)$인 $s \in I$에서 $r < s$이면 $\varphi(r) < \varphi(s) = y$가 되어 모순이므로 $s \le r$이고 $|G(y) - L| = |H(s) - L| < \varepsilon$이다. 이상적분의 정의(왼쪽 끝)에 의해 두 이상적분은 함께 수렴하고 값이 같다. 발산도 "$|\cdot - L| < \varepsilon$"을 "$M < \cdot$"("$\cdot < M$")로 바꾸어 같은 $r'$, $r$로 보인다.

**5의 증명.** $t_0 \in I$를 하나 잡고 $s_0 = \varphi(t_0)$, $I' = [t_0, d)$, $I'' = (c, t_0]$라 하자. $\varphi|_{I'}$은 [[continuously-differentiable]]의 (2)에 의해 연속미분가능하고 순증가이며 $\varphi(t_0) = s_0$이다. $b$가 실수이면 이상적분 (3)의 (ii)에 의해 $\varphi|_{I'}$은 $I'$의 오른쪽 끝에서 $b$로 수렴하고, $b$가 $\infty$이면 실수 $M$마다 가정의 $r \in I$로 $r' = \max\{r, t_0\}$를 잡아 $r' \le t$인 $t \in I'$에서 $M < \varphi(t)$이므로 $\infty$로 발산한다. 또 $s_0 < b$이다($b$가 실수이면 1의 증명의 상의 논법으로, $\infty$이면 바로). 따라서 (1)을 $I'$, $[s_0, b)$에 쓸 수 있고 $\varphi(I') = [s_0, b)$이다. 같은 꼴로 $a < s_0$이고($a$가 실수이면 4의 증명의 상의 논법으로) 이상적분 (3)의 (iii)과 $\min\{r, t_0\}$로 (4)를 $I''$, $(a, s_0]$에 쓸 수 있으며 $\varphi(I'') = (a, s_0]$이다. 두 상의 합집합은 $J$이므로 $\varphi(I) = J$이다. $h$를 $I$ 위의 $f(\varphi(t))\varphi'(t)$라 하면 $(\varphi|_{I'})' = \varphi'|_{I'}$이므로 (1)의 피적분함수는 $h|_{I'}$이고 (4)의 것은 $h|_{I''}$이다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의와 (1)에 의해, $\int_a^b f$가 수렴하는 것은 정확히 $\int_a^{s_0} f$와 $\int_{s_0}^b f$가 모두 수렴할 때이고, (4)와 (1)에 의해 이것은 정확히 $\int_c^{t_0} h$와 $\int_{t_0}^d h$가 모두 수렴할 때, 곧 $\int_c^d h$가 수렴할 때이다. 이때 두 값은 각 조각의 값이 같으므로 합도 같다.

**6의 증명.** $\varphi(t) = mt + k$로 정한 $\varphi : I \to \mathbb{R}$는 연속미분가능하고 $\varphi' = m$이며, $m < 0$이므로 순서 성질 (4)의 (ii)에 의해 순감소이다. $\varphi(c) = b$이다. $a$가 실수이면 $a < b$와 $m < 0$에서 $c < d$이고, $t \in I$에서 $|\varphi(t) - a| = (-m)(d - t)$이므로 $r = \max\{c, d - \varepsilon(-2m)^{-1}\}$로 $r \le t$에서 $|\varphi(t) - a| \le \varepsilon/2 < \varepsilon$이다. $a$가 $-\infty$이면 실수 $M$에 대하여 $r = \max\{c, (M - k)/m + 1\}$로 $r \le t$에서 $mt + k \le M + m < M$이다. 따라서 (2)의 가정이 성립하고, $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^d (-m) f(mt + k)\,dt$가 수렴할 때이며 값이 같다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)을 상수 $-m$과 $(-m)^{-1}$에 써서 결론을 얻는다.

**7의 증명.** $\varphi(t) = mt + k$는 $I$ 위에서 연속미분가능하고 순증가이다. $d$가 실수이면 3의 증명과 같은 $r$로 $\varphi$는 $I$의 오른쪽 끝에서 $b$로 수렴하고, $\infty$이면 같은 $r$로 $\infty$로 발산한다($\max$ 안의 $c$ 대신 $I$의 원소 하나를 쓴다). $c$가 실수이면 $t \in I$에서 $|\varphi(t) - a| = m(t - c)$이므로 $r = \min\{t_0, c + \varepsilon(2m)^{-1}\}$($t_0 \in I$)로 $t \le r$에서 $|\varphi(t) - a| < \varepsilon$이고, $c$가 $-\infty$이면 실수 $M$에 대하여 $r = \min\{t_0, (M - k)/m - 1\}$로 $t \le r$에서 $mt + k \le M - m < M$이다. 따라서 (5)의 가정이 성립하고, $\int_a^b f$와 $\int_c^d m f(mt + k)\,dt$는 함께 수렴하며 값이 같다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)을 상수 $m$과 $m^{-1}$에 써서 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[지수함수로 바꾸는 로그가 든 적분]
$\varphi = \exp|_{[1, \infty)}$, $I = [1, \infty)$, $J = [e, \infty)$로 둡니다. [[exponential-function|지수함수]]의 (2), (3)과 [[continuously-differentiable]]의 (2)에 의해 $\varphi$는 순증가이고 연속미분가능하며 $\varphi' = \varphi$이고, [[real-power]]의 (5)에 의해 $\varphi(1) = e$입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (1)에 의해 $\exp$는 $\infty$에서 $\infty$로 발산하므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)과 [[improper-integral|이상적분]]의 (6)의 (ii)에 의해 $\varphi$는 $I$의 오른쪽 끝에서 $\infty$로 발산합니다.

$f(x) = 1/\bigl(x\,(\ln x)^2\bigr)$로 정한 $f : J \to \mathbb{R}$는 $e \le x$에서 [[natural-logarithm]]의 (3)과 $\ln e = 1$에 의해 $1 \le \ln x$이므로 분모가 양수이고, 같은 항목의 (2)와 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 연속함수입니다. [[exponential-function|지수함수]]의 (1)에 의해 $\ln(\exp t) = t$이므로
$$
f(\varphi(t))\,\varphi'(t) = \frac{\exp t}{\exp t \cdot t^2} = \frac{1}{t^2}
$$
이며 [[real-power]]의 (2)에 의해 $1/t^2 = t^{-2}$이고, (1)과 [[p-integrals|p-적분]]의 (1)($a = 1$, $p = 2$)에 의해
$$
\int_e^\infty \frac{dx}{x\,(\ln x)^2} = \int_1^\infty t^{-2}\,dt = 1
$$
입니다. 같은 치환으로 $1/(x \ln x)$는 $1/t$가 되고, [[p-integrals|p-적분]]의 (1)($p = 1$)에 의해 $\int_1^\infty t^{-1}\,dt$가 $\infty$로 발산하므로 (1)의 마지막 문장에 의해 $\int_e^\infty \frac{dx}{x \ln x}$도 $\infty$로 발산합니다.
:::

:::counterexample[끝까지 가지 않는 치환]
$I = [0, \infty)$ 위의 $\varphi(t) = 1 - (t + 1)^{-1}$은 [[continuously-differentiable]]의 (4), (6), (3)에 의해 연속미분가능하고 $\varphi'(t) = (t + 1)^{-2}$이며, $0 \le s < t$이면 $0 < s + 1 < t + 1$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 순증가입니다. $\varphi(0) = 0$이고, $|\varphi(t) - 1| = (t + 1)^{-1}$이 $t > \varepsilon^{-1}$에서 $\varepsilon$보다 작으므로 $I$의 오른쪽 끝에서 $1$로 수렴합니다. $J = [0, 2)$와 값이 $1$인 상수함수 $f : J \to \mathbb{R}$를 잡으면 $\int_0^2 f$는 $\int_0^x f = x$가 $2$로 수렴하므로 $2$입니다. 그러나 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_0^s f(\varphi(t))\,\varphi'(t)\,dt = \int_0^s \varphi' = \varphi(s) - \varphi(0)$이고 이것은 $1$로 수렴하므로 $\int_0^\infty f(\varphi(t))\varphi'(t)\,dt = 1$입니다. 이 $\varphi$는 $J$의 끝 $2$가 아니라 $1$로 가서 (1)의 가정을 만족하지 않고, $\varphi(I) = [0, 1)$은 $J$가 아닙니다. 끝에서 $b$로 간다는 가정을 빼면 두 값이 다를 수 있습니다.
:::

## 확인 질문

:::check[역수의 제곱으로 바꾸어 0 부터 1 까지의 x 의 −1/2 제곱의 이상적분을 구하면 무엇이 되는가?]
$2$입니다. $I = [1, \infty)$ 위의 $\varphi(t) = t^{-2}$는 [[real-power]]의 (7)의 (ii), (6)의 (ii)에 의해 연속미분가능하고 순감소이며 $\varphi(1) = 1$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $\infty$에서 $0$으로 수렴합니다. $(0, 1]$ 위의 $f(x) = x^{-1/2}$은 연속함수이고, $f(\varphi(t))(-\varphi'(t)) = (t^{-2})^{-1/2} \cdot 2t^{-3} = 2t^{-2}$입니다([[real-power]]의 (4)의 (ii), (iii)). (2)와 [[properties-of-improper-integrals|이상적분의 성질]]의 (1), [[p-integrals|p-적분]]의 (1)에 의해 $\int_0^1 x^{-1/2}\,dx = \int_1^\infty 2t^{-2}\,dt = 2$이고, 이것은 [[p-integrals|p-적분]]의 (2)에서 $b = 1$, $p = 1/2$로 얻는 값 $1/(1/2) = 2$와 같습니다.
:::

:::check[일차 치환으로 0 부터 무한대까지 exp(−3t) 의 이상적분을 exp(−x) 의 이상적분과 견주면 무엇을 얻는가?]
$\int_0^\infty \exp(-3t)\,dt = 1/3$입니다. (3)을 $J = [0, \infty)$ 위의 $f(x) = \exp(-x)$, $m = 3$, $k = 0$으로 쓰면 $c = 0$, $d = \infty$이고 $\int_0^\infty \exp(-x)\,dx = 3\int_0^\infty \exp(-3t)\,dt$입니다. [[p-integrals|p-적분]]의 (4)에 의해 왼쪽은 $1$이므로 $\int_0^\infty \exp(-3t)\,dt = 1/3$이고, 이것은 같은 (4)를 $a = 3$으로 쓴 값과 같습니다.
:::
