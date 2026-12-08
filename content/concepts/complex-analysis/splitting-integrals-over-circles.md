---
title: 원 위의 적분 쪼개기
title_en: Splitting Integrals over Circles
aliases: [원 적분 쪼개기, 원 위의 적분 나누기, 원환 부채꼴 경로열, 부채꼴 경로열, splitting a circle into arcs, annular sector chain]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원호 경로 위의 적분은 각의 구간을 여러 조각으로 나눈 원호들 위의 적분의 합이고, 원 위의 적분은 위아래 두 반원 경로열 위의 적분의 합이다. 두 원 사이를 부채꼴 모양으로 자른 닫힌 경로열들을 정의하고, 그 위의 적분을 모두 더하면 가운데 선분들이 지워져 두 원 위의 적분의 차만 남는다는 것과, 각 부채꼴 조각이 한 점에서 일정한 거리 안에 든다는 어림을 증명한다."
requires: [absolute-value, circular-arc-path, complex-exponential-function, complex-field, complex-finite-sum, complex-number, complex-triangle-inequality, cosine-and-sine, definition-of-pi, function, integral-of-complex-valued-function, integrals-over-circles, interval, modulus-of-complex-number, order-properties-of-reals, path-in-the-complex-plane, path-integral, periodicity-of-trigonometric-functions, riemann-integral, subspace-and-continuity, unit-circle-parametrization]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.1절 Line integrals, Exercise 3.1.11 (p.59); 3.2절 Starter versions of Cauchy, Theorem 3.2.15 의 증명과 Figure 3.7 (p.69); 4.1절 The logarithm and the winding number, Exercise 4.1.8 (p.96); 4.4절 Laurent series, Theorem 4.4.2 의 증명 (p.105); 5.3절 Residue theorem, Example 5.3.6 (pp.133–134)"
    checked: original
    note: "출처 Exercise 3.1.11(p.59)은 [a, b] 와 [b, c] 위의 두 경로를 이어 [a, c] 위의 경로 하나로 만들면 그 적분이 두 경로의 적분의 합과 같다는 것을 보이게 한다. (1)은 이것을 원호 하나를 여러 원호로 나누는 쪽에서 본 것이다. 출처 Example 5.3.6(pp.133–134, 경로는 p.134)은 선분 [−r, r] 과 원점이 중심인 반지름 r 의 위쪽 반원 γ_r(t) = re^{it}(t ∈ [0, π])을 이은 순환 Γ_r 을 쓴다. (3)의 D₊ 는 이것과 같은 경로열을 중심이 a 인 원에서 정의한 것이다. 출처는 그 순환이 i 를 한 번 돌고 −i 는 돌지 않는다는 것을 감는 수로 말한다. 예시 '위쪽 반원 경로열 위의 적분'은 위쪽 반원 경로열이 i 를 둘러싸고 아래쪽이 i 에서 떨어져 있다는 것을 본다는 점에서 이 예와 같은 대상이다. (4)의 (iii)의 오른쪽 두 원 위의 적분의 차는 출처 Theorem 4.4.2 의 증명(p.105)이 쓰는 순환 Γ = ∂Δ_{s₂}(p) − ∂Δ_{s₁}(p) 위의 적분이다. 출처는 조각으로 자르지 않고 감는 수로 Γ 가 원환에서 0 과 호몰로그라는 것을 보인다. 예시 '네 조각으로 자른 고리'의 결론(z⁻¹ 의 두 원 위의 적분의 차가 0)은 출처 Exercise 4.1.8(p.96, ∂Δ_{r₂}(p) − ∂Δ_{r₁}(p) 의 감는 수가 구멍 안의 점에서 0)을 p = 0 에서 본 것과 같다. 출처 Theorem 3.2.15 의 증명(p.69, Figure 3.7)은 원 γ 와 그 안의 작은 원 α 사이를 선분 둘로 잘라 닫힌 경로 c₁, c₂ 를 만들고 사슬로 c₁ + c₂ = γ − α 라고 적는다. (4)의 (iii)은 두 원 사이를 잘라 만든 닫힌 경로열의 적분의 합이 두 원 위의 적분의 차라는 점에서 이것과 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절의 Theorem holomorphiclaurent 의 증명과 그림 laurentfig, source/sec_LaurentSeries.ptx:219–250, source/prefigure/laurent_path.xml; Taking Cauchy's Formulas to the Limit 절의 Example ex_eximpropint, source/sec_cauchytothelimit.ptx:251–329"
    checked: original
    note: "출처 Theorem holomorphiclaurent 의 증명(sec_LaurentSeries.ptx:219–237)은 그림 laurentfig(240–248, 그림 파일 prefigure/laurent_path.xml)의 경로 γ 위의 적분을 두 원 γ₂ = C[0, r₂] 와 γ₁ = C[0, r₁] 위의 적분의 차로 쓴다. 그림의 경로는 바깥 원, 두 원을 잇는 반지름 방향의 선분 하나를 두 방향으로, 안쪽 원을 반대 방향으로 지난다. (4)의 (ii)에서 이웃한 조각의 선분이 지워지는 것은 이 그림에서 선분 위의 두 적분이 지워지는 것과 같은 발상이다. 확인 질문 'N = 1 이면 (4)의 (iii)은 무엇을 말하는가?'의 닫힌 경로열 Ξ_{a;r₁,r₂}^{[0,2π]} 는 이 그림의 경로와 같은 모양이다(그림의 선분은 각 120° 에 있다). 출처 Example ex_eximpropint(sec_cauchytothelimit.ptx:251–329)는 실수축의 선분 [−R, R] 과 위쪽 반평면의 반지름 R 인 원호 γ_R 로 된 반원 경로 σ_R 를 쓴다. (3)의 D₊ 는 이것과 같은 경로열을 중심이 a 인 원에서 정의한 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
원호 경로 $\gamma_{a,r}^{[\alpha,\beta]}$는 [[circular-arc-path|원호 경로]]의 것이고, C¹ 경로, 시작점, 끝점, 상, 닫힌 경로열, 선분 경로 $\sigma_{z,w}$, 원 경로 $\gamma_{a,r}$, 뒤집은 경로 $\gamma^-$, 경로열과 그 상은 [[path-in-the-complex-plane|경로]]의 것이다. "상 위에서 연속"과 경로 적분, 경로열의 경로 적분은 [[path-integral|경로 적분]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소수의 유한 합은 [[complex-finite-sum]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 사인 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. $K \subseteq S \subseteq \mathbb{C}$이고 $f : S \to \mathbb{C}$가 연속이 아니어도, 제한 $f|_K$가 연속이면 "$f$가 $K$ 위에서 연속"이라 한다(경로 적분 항목의 정의).

아래에서 $a$는 복소수, $r$은 양의 실수이다.

1. (원호를 여러 원호로 나누기) $\alpha < \beta$인 실수 $\alpha$, $\beta$와 자연수 $N$, 그리고 $\alpha = \theta_0 < \theta_1 < \dots < \theta_N = \beta$인 실수 $\theta_0, \dots, \theta_N$이 있다고 하자. 그러면 $(\gamma_{a,r}^{[\theta_0,\theta_1]}, \dots, \gamma_{a,r}^{[\theta_{N-1},\theta_N]})$은 경로열이고, 각 $\gamma_{a,r}^{[\theta_{j-1},\theta_j]}$의 상은 $\gamma_{a,r}^{[\alpha,\beta]}$의 상 $K$의 부분집합이다. $K \subseteq S$이고 $f : S \to \mathbb{C}$가 $K$ 위에서 연속이면
   $$
   \int_{\gamma_{a,r}^{[\alpha,\beta]}} f = \sum_{j=1}^{N} \int_{\gamma_{a,r}^{[\theta_{j-1},\theta_j]}} f
   $$
   이다. 특히 $\alpha = 0$, $\beta = 2\pi$이면 왼쪽은 $\int_{\gamma_{a,r}} f$이다.
2. (고른 나누기) $\alpha < \beta$이고 $N$이 자연수이면, $0 \le j \le N$인 정수 $j$에서 $\theta_j = \alpha + j(\beta - \alpha)/N$으로 둔 수들은 (1)의 조건을 만족하고, 모든 $j$에서 $\theta_j - \theta_{j-1} = (\beta - \alpha)/N$이다. 특히 $\theta_j = 2\pi j / N$으로 두면 원 경로 $\gamma_{a,r}$에 (1)을 쓸 수 있다.
3. (두 반원) $K$를 $\gamma_{a,r}$의 상, $L$을 $\sigma_{a-r,a+r}$의 상이라 하자.
   - (i) $f$가 $K$ 위에서 연속이면 $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r}^{[0,\pi]}} f + \int_{\gamma_{a,r}^{[\pi,2\pi]}} f$이다.
   - (ii) $D_+ = (\sigma_{a-r,a+r}, \gamma_{a,r}^{[0,\pi]})$와 $D_- = (\gamma_{a,r}^{[\pi,2\pi]}, \sigma_{a+r,a-r})$는 닫힌 경로열이다. $K \cup L \subseteq S$이고 $f : S \to \mathbb{C}$가 $K$ 위에서 연속이며 $L$ 위에서 연속이면 $\int_{D_+} f + \int_{D_-} f = \int_{\gamma_{a,r}} f$이다.
   - (iii) $0 \le t \le \pi$인 실수 $t$에서 $0 \le \sin t$이고, $\pi \le t \le 2\pi$인 실수 $t$에서 $\sin t \le 0$이다. 따라서 $D_+$의 상의 모든 점 $z$에서 $\operatorname{Im} a \le \operatorname{Im} z$이고, $D_-$의 상의 모든 점 $z$에서 $\operatorname{Im} z \le \operatorname{Im} a$이며, 두 상의 모든 점 $z$에서 $|z - a| \le r$이다.
4. (**원환 부채꼴 경로열**) $r_1$, $r_2$를 $0 < r_1 < r_2$인 실수라 하자. $\alpha < \beta$인 실수 $\alpha$, $\beta$에 대하여 네 경로의 열
   $$
   \begin{aligned}
   &\Xi_{a;r_1,r_2}^{[\alpha,\beta]} = \bigl(\gamma_{a,r_2}^{[\alpha,\beta]}, \\
   &\quad \sigma_{a + r_2\exp(i\beta),\, a + r_1\exp(i\beta)}, \\
   &\quad (\gamma_{a,r_1}^{[\alpha,\beta]})^-, \\
   &\quad \sigma_{a + r_1\exp(i\alpha),\, a + r_2\exp(i\alpha)}\bigr)
   \end{aligned}
   $$
   을 중심이 $a$이고 반지름이 $r_1$과 $r_2$ 사이이며 각이 $\alpha$에서 $\beta$까지인 **원환 부채꼴 경로열**이라 한다. $A = \{z \in \mathbb{C} : r_1 \le |z - a| \le r_2\}$로 두자.
   - (i) $\Xi_{a;r_1,r_2}^{[\alpha,\beta]}$는 닫힌 경로열이다. 그 상의 모든 점 $z$는 $r_1 \le s \le r_2$, $\alpha \le t \le \beta$인 어떤 실수 $s$, $t$로 $z = a + s\exp(it)$라 쓸 수 있고, 따라서 $z \in A$이다.
   - (ii) (선분이 지워진다) $A \subseteq S$이고 $f : S \to \mathbb{C}$가 $A$ 위에서 연속이라 하자. $\alpha = \theta_0 < \theta_1 < \dots < \theta_N = \beta$이면($N$은 자연수)
     $$
     \begin{aligned}
     &\sum_{j=1}^{N} \int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f \\
     &\quad = \int_{\gamma_{a,r_2}^{[\alpha,\beta]}} f - \int_{\gamma_{a,r_1}^{[\alpha,\beta]}} f \\
     &\qquad + \int_{\sigma_{a + r_1\exp(i\alpha),\, a + r_2\exp(i\alpha)}} f \\
     &\qquad - \int_{\sigma_{a + r_1\exp(i\beta),\, a + r_2\exp(i\beta)}} f
     \end{aligned}
     $$
     이다.
   - (iii) (원 전체) 특히 $\alpha = 0$, $\beta = 2\pi$이면, (ii)의 조건 아래
     $$
     \begin{aligned}
     &\sum_{j=1}^{N} \int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f \\
     &\quad = \int_{\gamma_{a,r_2}} f - \int_{\gamma_{a,r_1}} f
     \end{aligned}
     $$
     이다.
5. (부채꼴 조각의 어림) (4)의 $r_1$, $r_2$, $\alpha < \beta$에 대하여 $m = (r_1 + r_2)/2$, $\varphi = (\alpha + \beta)/2$, $c = a + m\exp(i\varphi)$로 두자. $\Xi_{a;r_1,r_2}^{[\alpha,\beta]}$의 상의 모든 점 $z$에서
   $$
   |z - c| \le \frac{r_2 - r_1}{2} + \frac{m(\beta - \alpha)}{2}
   $$
   이다.
:::

:::english
Arc paths $\gamma_{a,r}^{[\alpha,\beta]}$ are those of the circular arc path entry; paths, chains of paths, segment paths $\sigma_{z,w}$, circle paths $\gamma_{a,r}$, reversed paths $\gamma^-$ and path integrals are those of the earlier entries. Below, $a$ is a complex number and $r$ a positive real number.

1. (Splitting an arc into arcs) Let $\alpha < \beta$ be real numbers, $N$ a natural number, and $\alpha = \theta_0 < \theta_1 < \dots < \theta_N = \beta$ real numbers. Then $(\gamma_{a,r}^{[\theta_0,\theta_1]}, \dots, \gamma_{a,r}^{[\theta_{N-1},\theta_N]})$ is a chain of paths, and the image of each $\gamma_{a,r}^{[\theta_{j-1},\theta_j]}$ is a subset of the image $K$ of $\gamma_{a,r}^{[\alpha,\beta]}$. If $K \subseteq S$ and $f : S \to \mathbb{C}$ is continuous on $K$, then
   $$
   \int_{\gamma_{a,r}^{[\alpha,\beta]}} f = \sum_{j=1}^{N} \int_{\gamma_{a,r}^{[\theta_{j-1},\theta_j]}} f.
   $$
   In particular, if $\alpha = 0$ and $\beta = 2\pi$, the left side is $\int_{\gamma_{a,r}} f$.
2. (Equal division) If $\alpha < \beta$ and $N$ is a natural number, the numbers $\theta_j = \alpha + j(\beta - \alpha)/N$ for integers $0 \le j \le N$ satisfy the conditions of (1), and $\theta_j - \theta_{j-1} = (\beta - \alpha)/N$ for all $j$. In particular, with $\theta_j = 2\pi j / N$, (1) applies to the circle path $\gamma_{a,r}$.
3. (Two half circles) Let $K$ be the image of $\gamma_{a,r}$ and $L$ the image of $\sigma_{a-r,a+r}$.
   - (i) If $f$ is continuous on $K$, then $\int_{\gamma_{a,r}} f = \int_{\gamma_{a,r}^{[0,\pi]}} f + \int_{\gamma_{a,r}^{[\pi,2\pi]}} f$.
   - (ii) $D_+ = (\sigma_{a-r,a+r}, \gamma_{a,r}^{[0,\pi]})$ and $D_- = (\gamma_{a,r}^{[\pi,2\pi]}, \sigma_{a+r,a-r})$ are closed chains of paths. If $K \cup L \subseteq S$ and $f : S \to \mathbb{C}$ is continuous on $K$ and on $L$, then $\int_{D_+} f + \int_{D_-} f = \int_{\gamma_{a,r}} f$.
   - (iii) For real $t$ with $0 \le t \le \pi$, $0 \le \sin t$, and for real $t$ with $\pi \le t \le 2\pi$, $\sin t \le 0$. Hence every point $z$ of the image of $D_+$ satisfies $\operatorname{Im} a \le \operatorname{Im} z$, every point $z$ of the image of $D_-$ satisfies $\operatorname{Im} z \le \operatorname{Im} a$, and every point $z$ of either image satisfies $|z - a| \le r$.
4. (**Annular sector chain**) Let $r_1$, $r_2$ be real numbers with $0 < r_1 < r_2$. For real numbers $\alpha < \beta$, the sequence of four paths
   $$
   \begin{aligned}
   &\Xi_{a;r_1,r_2}^{[\alpha,\beta]} = \bigl(\gamma_{a,r_2}^{[\alpha,\beta]}, \\
   &\quad \sigma_{a + r_2\exp(i\beta),\, a + r_1\exp(i\beta)}, \\
   &\quad (\gamma_{a,r_1}^{[\alpha,\beta]})^-, \\
   &\quad \sigma_{a + r_1\exp(i\alpha),\, a + r_2\exp(i\alpha)}\bigr)
   \end{aligned}
   $$
   is called the **annular sector chain** with center $a$, radii between $r_1$ and $r_2$, and angles from $\alpha$ to $\beta$. Put $A = \{z \in \mathbb{C} : r_1 \le |z - a| \le r_2\}$.
   - (i) $\Xi_{a;r_1,r_2}^{[\alpha,\beta]}$ is a closed chain of paths. Every point $z$ of its image can be written $z = a + s\exp(it)$ with real $s$, $t$ such that $r_1 \le s \le r_2$ and $\alpha \le t \le \beta$; hence $z \in A$.
   - (ii) (The segments cancel) Let $A \subseteq S$ and let $f : S \to \mathbb{C}$ be continuous on $A$. If $\alpha = \theta_0 < \theta_1 < \dots < \theta_N = \beta$ ($N$ a natural number), then
     $$
     \begin{aligned}
     &\sum_{j=1}^{N} \int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f \\
     &\quad = \int_{\gamma_{a,r_2}^{[\alpha,\beta]}} f - \int_{\gamma_{a,r_1}^{[\alpha,\beta]}} f \\
     &\qquad + \int_{\sigma_{a + r_1\exp(i\alpha),\, a + r_2\exp(i\alpha)}} f \\
     &\qquad - \int_{\sigma_{a + r_1\exp(i\beta),\, a + r_2\exp(i\beta)}} f.
     \end{aligned}
     $$
   - (iii) (The whole circle) In particular, if $\alpha = 0$ and $\beta = 2\pi$, then under the conditions of (ii)
     $$
     \begin{aligned}
     &\sum_{j=1}^{N} \int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f \\
     &\quad = \int_{\gamma_{a,r_2}} f - \int_{\gamma_{a,r_1}} f
     \end{aligned}.
     $$
5. (Bound for a sector piece) For $r_1$, $r_2$, $\alpha < \beta$ as in (4), put $m = (r_1 + r_2)/2$, $\varphi = (\alpha + \beta)/2$ and $c = a + m\exp(i\varphi)$. Every point $z$ of the image of $\Xi_{a;r_1,r_2}^{[\alpha,\beta]}$ satisfies
   $$
   |z - c| \le \frac{r_2 - r_1}{2} + \frac{m(\beta - \alpha)}{2}.
   $$
:::

## 직관

원 위의 적분은 각의 구간 $[0, 2\pi]$ 위의 적분이므로, 구간을 잘게 자르면 원도 원호로 잘리고 적분도 원호마다의 합으로 나뉩니다. (1)과 (3)의 (i)이 이것입니다.

(4)는 두 원 사이의 고리 모양의 띠를 케이크 자르듯 부채꼴 모양의 조각으로 자른 것입니다. 각 조각의 둘레를 바깥 원호, 안으로 들어가는 선분, 안쪽 원호를 거꾸로, 밖으로 나오는 선분의 차례로 한 바퀴 돌면 닫힌 경로열이 됩니다. 이웃한 두 조각은 선분 하나를 같이 쓰는데, 한 조각은 그 선분을 안으로, 다른 조각은 밖으로 지나므로 그 위의 두 적분이 지워집니다. 모든 조각의 적분을 더하면 바깥 원호들은 바깥 원을, 안쪽 원호들은 안쪽 원을 거꾸로 한 바퀴 돈 것이 되어 두 원 위의 적분의 차가 남고, 맨 처음과 맨 끝의 선분은 원이 한 바퀴 돌아 같은 선분이 되므로 역시 지워집니다.

(5)는 조각이 가늘면 그 조각이 중심 가까운 한 점 $c$의 둘레에 모여 있다는 것입니다. 오른쪽의 첫 항은 띠의 두께의 절반, 둘째 항은 반지름이 $m$인 원에서 각의 폭의 절반만큼 가는 호의 길이입니다. 조각을 많이 만들면 둘째 항이 얼마든지 작아지지만 첫째 항은 그대로이므로, 이 어림은 반지름이 띠의 두께의 절반보다 조금 큰 원판 하나에 조각이 들어간다는 것을 말해 줄 뿐입니다.

## 증명

:::idea
(1)은 원호를 둘로 나누는 것([[circular-arc-path|원호 경로]]의 (4))을 조각 수에 대한 귀납으로 되풀이한 것이다. (4)의 (ii)는 각 조각의 적분을 "바깥 원호 − 안쪽 원호 + 시작 각의 선분 − 끝 각의 선분"으로 쓴 뒤 더하면 선분들의 항이 망원 합이 되어 처음과 끝만 남는다는 것이다. (5)는 $z - c$를 반지름 쪽의 차와 각 쪽의 차로 나눈 삼각부등식이다.
:::

:::hint
(4)의 (ii)에서 $0 \le k \le N$인 $k$마다 $L_k = \int_{\sigma_{a + r_1\exp(i\theta_k),\, a + r_2\exp(i\theta_k)}} f$로 두면, $j$번째 조각의 적분은 (바깥 원호의 적분) $-$ (안쪽 원호의 적분) $+ L_{j-1} - L_j$이다.
:::

:::proof
아래에서 [[circular-arc-path|원호 경로]]를 "원호", [[path-in-the-complex-plane|경로]]를 "경로", [[path-integral|경로 적분]]을 "경로 적분", [[complex-finite-sum]]을 "유한 합", [[modulus-of-complex-number]]을 "절댓값"으로 줄여 쓴다. $K' \subseteq K \subseteq S$이고 $f : S \to \mathbb{C}$가 $K$ 위에서 연속이면, $f|_{K'} = (f|_K)|_{K'}$이므로 [[subspace-and-continuity]]의 (2)에 의해 $f$는 $K'$ 위에서도 연속이다. 아래에서는 이것을 "제한의 연속"이라 한다.

**1의 증명.** $\theta$들이 늘어나므로, $j$에 대한 귀납으로 $1 \le j \le N$인 모든 $j$에서 $\alpha = \theta_0 \le \theta_{j-1} < \theta_j \le \theta_N = \beta$이다. 따라서 $[\theta_{j-1}, \theta_j] \subseteq [\alpha, \beta]$이고, 원호 경로들의 값은 같은 식이므로 각 $\gamma_{a,r}^{[\theta_{j-1},\theta_j]}$의 상은 $K$의 부분집합이다. 원호 (1)에 의해 $\gamma_{a,r}^{[\theta_{j-1},\theta_j]}$의 끝점과 $\gamma_{a,r}^{[\theta_j,\theta_{j+1}]}$의 시작점은 모두 $a + r\exp(i\theta_j)$이므로 이 열은 경로열이다.

등식은 $N$에 대한 귀납으로 보인다. 귀납 명제는 "모든 실수 $\alpha < \beta$, 조건을 만족하는 모든 $\theta_0, \dots, \theta_N$, 그리고 $\gamma_{a,r}^{[\alpha,\beta]}$의 상 위에서 연속인 모든 $f$에서 등식이 성립한다"이다. $N = 1$이면 $\theta_0 = \alpha$, $\theta_1 = \beta$이고 유한 합 (2)에 의해 오른쪽은 $\int_{\gamma_{a,r}^{[\alpha,\beta]}} f$이다. $N$에서 성립한다 하고 $\alpha = \theta_0 < \dots < \theta_{N+1} = \beta$라 하자. 원호 (4)를 $\theta = \theta_N$으로 쓰면 $f$는 $\gamma_{a,r}^{[\alpha,\theta_N]}$의 상 위에서 연속이고
$$
\int_{\gamma_{a,r}^{[\alpha,\beta]}} f = \int_{\gamma_{a,r}^{[\alpha,\theta_N]}} f + \int_{\gamma_{a,r}^{[\theta_N,\beta]}} f
$$
이다. 귀납 가정을 $[\alpha, \theta_N]$과 $\theta_0, \dots, \theta_N$에 쓰면 오른쪽 첫 항은 $\sum_{j=1}^{N} \int_{\gamma_{a,r}^{[\theta_{j-1},\theta_j]}} f$이고, 유한 합 (2)의 끝항 등식에 의해 결론을 얻는다. 끝으로 $\alpha = 0$, $\beta = 2\pi$이면 원호 (2)에 의해 $\gamma_{a,r}^{[0,2\pi]} = \gamma_{a,r}$이다.

**2의 증명.** $\delta = (\beta - \alpha)/N$으로 두면 $0 < \delta$이고 $1 \le j \le N$에서 $\theta_j - \theta_{j-1} = \delta$이므로 $\theta_{j-1} < \theta_j$이다. $\theta_0 = \alpha$이고 $\theta_N = \alpha + (\beta - \alpha) = \beta$이다. $\alpha = 0$, $\beta = 2\pi$이면 $\theta_j = 2\pi j / N$이다.

**3의 증명.** (i)은 (1)을 $\alpha = 0$, $\beta = 2\pi$, $N = 2$, $\theta_1 = \pi$로 쓴 것이다($0 < \pi < 2\pi$).

(ii) [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$, $\exp(2\pi i) = 1$이고, [[complex-exponential-function]]에 의해 $\exp(0) = 1$이다. 경로 (2)와 원호 (1)에 의해 $\sigma_{a-r,a+r}$은 $a - r$에서 $a + r$로 가고, $\gamma_{a,r}^{[0,\pi]}$는 $a + r$에서 $a - r$로 가므로 $D_+$는 시작점과 끝점이 $a - r$인 닫힌 경로열이다. $\gamma_{a,r}^{[\pi,2\pi]}$는 $a - r$에서 $a + r$로 가고 $\sigma_{a+r,a-r}$은 $a + r$에서 $a - r$로 가므로 $D_-$도 닫힌 경로열이다. 두 원호의 상은 (1)에 의해 $K$의 부분집합이고 경로 (4)에 의해 $\sigma_{a+r,a-r}$의 상은 $L$이므로, 제한의 연속에 의해 아래 적분들이 모두 정해진다. 경로열의 경로 적분의 정의와 경로 적분 (2)에 의해
$$
\begin{aligned}
&\int_{D_+} f + \int_{D_-} f \\
&\quad = \int_{\sigma_{a-r,a+r}} f + \int_{\gamma_{a,r}^{[0,\pi]}} f \\
&\qquad + \int_{\gamma_{a,r}^{[\pi,2\pi]}} f - \int_{\sigma_{a-r,a+r}} f
\end{aligned}
$$
이고, 선분의 두 항이 지워지므로 (i)에 의해 이것은 $\int_{\gamma_{a,r}} f$이다.

(iii) 먼저 $0 \le t \le \pi$에서 $0 \le \sin t$를 보이자. $t = 0$이면 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\sin 0 = 0$이다. $0 < t \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)의 (i)에 의해 $0 < \sin t$이다. $\pi/2 < t \le \pi$이면 $x = t - \pi/2$는 $0 < x \le \pi/2$이고, 삼각함수의 주기성의 (2)에 의해 $\sin t = \sin(x + \pi/2) = \cos x$이며, 원주율의 (6)에 의해 $0 \le \cos x$이다. 다음으로 $\pi \le t \le 2\pi$이면 $x = t - \pi$는 $0 \le x \le \pi$이고 같은 번호 (2)에 의해 $\sin t = \sin(x + \pi) = -\sin x \le 0$이다.

$D_+$의 상의 점 $z$는 $\sigma_{a-r,a+r}$의 상에 있거나 $\gamma_{a,r}^{[0,\pi]}$의 상에 있다. 앞의 경우 $0 \le \lambda \le 1$인 실수 $\lambda$로 $z = a - r + \lambda(2r) = a + (2\lambda - 1)r$이므로, [[complex-number]]의 덧셈의 정의(성분마다 더한다)와 [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Im} z = \operatorname{Im} a$이고, $-1 \le 2\lambda - 1 \le 1$이므로 절댓값 (5)에 의해 $|z - a| = |2\lambda - 1|\,r \le r$이다. 뒤의 경우 $0 \le t \le \pi$인 $t$로 $z = a + r\exp(it)$이고, 같은 두 번호와 사인의 정의에 의해 $\operatorname{Im} z = \operatorname{Im} a + r\sin t \ge \operatorname{Im} a$이며, 원호 (1)에 의해 $|z - a| = r$이다. $D_-$도 같다. 선분은 경로 (4)에 의해 상이 $L$로 같고, 원호의 $t$는 $\pi \le t \le 2\pi$이므로 $r\sin t \le 0$이다.

**4의 증명.** 이 증명에서 실수 $s$, $t$에 대하여 $q_s(t) = a + s\exp(it)$로 쓴다.

(i) 원호 (1)에 의해 바깥 원호는 $q_{r_2}(\alpha)$에서 $q_{r_2}(\beta)$로 간다. 경로 (2)에 의해 둘째 경로는 $q_{r_2}(\beta)$에서 $q_{r_1}(\beta)$로 간다. 원호 (1)과 경로 (4)에 의해 셋째 경로는 $q_{r_1}(\beta)$에서 $q_{r_1}(\alpha)$로 가는 C¹ 경로이다. 넷째 경로는 $q_{r_1}(\alpha)$에서 $q_{r_2}(\alpha)$로 간다. 따라서 이 열은 경로열이고 시작점과 끝점이 모두 $q_{r_2}(\alpha)$이므로 닫힌 경로열이다.

상의 점 $z$를 보자. 바깥 원호의 상에 있으면 $\alpha \le t \le \beta$인 $t$로 $z = q_{r_2}(t)$이고 $s = r_2$로 둔다. 셋째 경로의 상은 경로 (4)에 의해 안쪽 원호의 상과 같으므로, 거기 있으면 $z = q_{r_1}(t)$이고 $s = r_1$로 둔다. 둘째 경로의 상에 있으면 $0 \le \lambda \le 1$인 $\lambda$로
$$
\begin{aligned}
z &= q_{r_2}(\beta) + \lambda\bigl(q_{r_1}(\beta) - q_{r_2}(\beta)\bigr) \\
&= a + \bigl(r_2 - \lambda(r_2 - r_1)\bigr)\exp(i\beta)
\end{aligned}
$$
이므로 $s = r_2 - \lambda(r_2 - r_1)$, $t = \beta$로 두면 $r_1 \le s \le r_2$이다. 넷째 경로도 같은 계산으로 $s = r_1 + \lambda(r_2 - r_1)$, $t = \alpha$이다. 어느 경우에나 $0 < r_1 \le s$이므로 절댓값 (3), (5)와 [[unit-circle-parametrization|단위원의 매개화]]의 (2)에 의해 $|z - a| = s|\exp(it)| = s$이고, 따라서 $z \in A$이다.

(ii) $1 \le j \le N$인 $j$마다 $O_j = \int_{\gamma_{a,r_2}^{[\theta_{j-1},\theta_j]}} f$, $I_j = \int_{\gamma_{a,r_1}^{[\theta_{j-1},\theta_j]}} f$로 두고, $0 \le k \le N$인 $k$마다 $L_k = \int_{\sigma_{q_{r_1}(\theta_k),\, q_{r_2}(\theta_k)}} f$로 두자. (i)에 의해 모든 조각의 경로의 상과 두 큰 원호, 두 끝 선분의 상이 $A$의 부분집합이므로 제한의 연속에 의해 이 적분들이 모두 정해진다. $j$번째 조각에 경로열의 경로 적분의 정의를 쓰고, 경로 적분 (2)를 셋째 경로(뒤집은 원호)와 둘째 경로($\sigma_{q_{r_2}(\theta_j),\, q_{r_1}(\theta_j)}$은 $\sigma_{q_{r_1}(\theta_j),\, q_{r_2}(\theta_j)}$을 뒤집은 것)에 쓰면
$$
\int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f = O_j - L_j - I_j + L_{j-1}
$$
이다. 유한 합 (4)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{N} \int_{\Xi_{a;r_1,r_2}^{[\theta_{j-1},\theta_j]}} f \\
&\quad = \sum_{j=1}^{N} O_j - \sum_{j=1}^{N} I_j \\
&\qquad + \sum_{j=1}^{N} (L_{j-1} - L_j)
\end{aligned}
$$
이다. 마지막 합은 $L_0 - L_N$이다. 이것은 $n$에 대한 귀납으로 $\sum_{j=1}^{n} (L_{j-1} - L_j) = L_0 - L_n$을 보이면 된다. $n = 1$이면 유한 합 (2)에 의해 양변이 $L_0 - L_1$이고, $n$에서 성립하면 유한 합 (2)에 의해 $n + 1$에서의 합은 $(L_0 - L_n) + (L_n - L_{n+1}) = L_0 - L_{n+1}$이다. (1)을 반지름 $r_2$와 $r_1$에 쓰면 $\sum_j O_j = \int_{\gamma_{a,r_2}^{[\alpha,\beta]}} f$이고 $\sum_j I_j = \int_{\gamma_{a,r_1}^{[\alpha,\beta]}} f$이다. $L_0$은 $\theta_0 = \alpha$에서, $L_N$은 $\theta_N = \beta$에서의 선분의 적분이므로 결론을 얻는다.

(iii) 삼각함수의 주기성의 (1)에 의해 $\exp(2\pi i) = 1 = \exp(0)$이므로 모든 $s$에서 $q_s(2\pi) = q_s(0)$이다. 따라서 (ii)의 두 선분은 같은 경로 $\sigma_{a + r_1,\, a + r_2}$이고 그 두 적분은 지워진다. 원호 (2)에 의해 $\gamma_{a,r_k}^{[0,2\pi]} = \gamma_{a,r_k}$($k = 1, 2$)이다.

**5의 증명.** (4)의 (i)에 의해 $z = a + s\exp(it)$이고 $r_1 \le s \le r_2$, $\alpha \le t \le \beta$이다. 체의 법칙으로
$$
\begin{aligned}
z - c &= (s - m)\exp(it) \\
&\quad + m\bigl(\exp(it) - \exp(i\varphi)\bigr)
\end{aligned}
$$
이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2), 절댓값 (3), (5), 단위원의 매개화의 (2)와 원호 (5)에 의해
$$
|z - c| \le |s - m| + m|t - \varphi|
$$
이다($0 < m$). $s - m \le r_2 - m = (r_2 - r_1)/2$이고 $m - s \le m - r_1 = (r_2 - r_1)/2$이므로 $|s - m| \le (r_2 - r_1)/2$이다. 같은 방법으로 $|t - \varphi| \le (\beta - \alpha)/2$이다. 두 어림을 더하면 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[네 조각으로 자른 고리]
$a = 0$, $r_1 = 1$, $r_2 = 2$, $N = 4$로 두고 $\theta_j = \pi j / 2$로 자르면 네 조각은 각 사분면에 하나씩 놓인 부채꼴 띠입니다. 첫 조각 $\Xi_{0;1,2}^{[0,\pi/2]}$는 $2$에서 바깥 원호를 따라 $2i$로, 선분으로 $i$로, 안쪽 원호를 거꾸로 따라 $1$로, 선분으로 다시 $2$로 돌아옵니다. 둘째 조각은 $1$에서 $2$로 가는 선분 대신 $i$에서 $2i$로 가는 선분으로 끝나는데, 이것은 첫 조각이 $2i$에서 $i$로 지난 선분을 뒤집은 것입니다. $f(z) = z^{-1}$이면 (4)의 (iii)과 [[integrals-over-circles|원 위의 적분]]의 (1)에 의해 네 조각의 적분의 합은 $2\pi i - 2\pi i = 0$입니다.
:::

:::example[위쪽 반원 경로열 위의 적분]
$a = 0$, $r = 2$, $f(z) = (z - i)^{-1}$로 두면 $f$는 $i$를 뺀 평면에서 연속이고, $\gamma_{0,2}$의 상과 $\sigma_{-2,2}$의 상은 $i$를 지나지 않습니다. [[integrals-over-circles|원 위의 적분]]의 (3)에 의해 $\int_{\gamma_{0,2}} f = 2\pi i$이므로 (3)의 (ii)에 의해 $\int_{D_+} f + \int_{D_-} f = 2\pi i$입니다. (3)의 (iii)에 의해 $D_-$의 상은 $\operatorname{Im} z \le 0$인 점들뿐이고 $\operatorname{Im} i = 1$이므로, $D_-$는 $i$에서 떨어진 쪽에 놓여 있습니다.
:::

:::counterexample[선분이 지워지지 않는 반쪽 고리]
(4)의 (ii)에서 $\beta - \alpha$가 $2\pi$의 정수배가 아니면 두 끝 선분은 다른 선분이므로 지워지지 않습니다. $a = 0$, $r_1 = 1$, $r_2 = 2$, $[\alpha, \beta] = [0, \pi]$, $f$를 값이 $1$인 상수함수로 두면, 경로 적분의 (4)에 의해 $\int_{\sigma_{1,2}} 1\,dz = 1$이고 $\int_{\sigma_{-1,-2}} 1\,dz = -1$이므로 끝 선분의 항은 $1 - (-1) = 2$입니다. 두 원호의 항은 각각 $-2 - 2 = -4$와 $-1 - 1 = -2$이므로 (ii)의 오른쪽은 $-4 - (-2) + 2 = 0$입니다. 이것은 조각 하나 $\Xi_{0;1,2}^{[0,\pi]}$가 닫힌 경로열이어서 상수의 적분이 $0$이라는 것과 맞습니다. 그러나 끝 선분의 항 $2$를 빼면 두 원호의 차 $-2$만 남아 $0$이 아닙니다.
:::

## 확인 질문

:::check[N = 1 이면 (4)의 (iii)은 무엇을 말하는가?]
조각이 $\Xi_{a;r_1,r_2}^{[0,2\pi]}$ 하나입니다. 이 닫힌 경로열은 바깥 원을 한 바퀴 돌고, $a + r_2$에서 $a + r_1$로 들어가 안쪽 원을 거꾸로 한 바퀴 돈 뒤 같은 선분으로 나옵니다. (iii)은 그 적분이 $\int_{\gamma_{a,r_2}} f - \int_{\gamma_{a,r_1}} f$라는 것입니다.
:::

:::check[(5)의 어림에서 조각 수를 늘리면 오른쪽은 0 에 가까워지는가?]
아닙니다. $N$개의 같은 조각으로 자르면 $\beta - \alpha = 2\pi / N$이므로 둘째 항 $m\pi / N$은 $N$을 늘리면 작아지지만, 첫째 항 $(r_2 - r_1)/2$는 $N$에 상관없이 그대로입니다. 오른쪽은 $(r_2 - r_1)/2$보다 늘 큽니다.
:::
