---
title: 자기일치 함수
title_en: Self-Concordant Functions
aliases: [자기일치 함수, 국소 노름, self-concordant function, local norm, Dikin ellipsoid, logarithmic barrier]
kind: definition
field: optimization
msc: ["90C51", "26B25"]
level: undergrad
summary: 볼록함수의 헤세 행렬로 점마다 길이를 재는 국소 노름을 정하고, 한 점에서 국소 노름으로 1 보다 가까운 점은 모두 정의역에 들며 그 점의 국소 노름이 원래 것과 정해진 비율 안에 있는 함수를 자기일치 함수라 한다. 음의 로그와 볼록 이차함수가 그 예이고, 합과 아핀 사상과의 합성에서 이 성질이 지켜져 일차부등식계의 로그 장벽도 자기일치이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, convex-set, convex-function, second-partial-derivatives, hessian-matrix, positive-definite-matrix, first-order-optimality-and-normal-cone, convexity-by-hessian, self-adjoint-map, matrix, linear-independence, interior-and-closure, linear-combination-and-span, semidefinite-cauchy-schwarz, rayleigh-quotient, least-upper-bound-property, natural-logarithm, derivative-rules, convexity-by-derivatives, partial-derivative, operator-norm, continuously-differentiable-rules, quadratic-form, rank-of-a-matrix, row-rank-equals-column-rank]
sources:
  - ref: bubeck-convex-optimization
    loc: "5.3.3 Self-concordant functions, Definition 5.1 과 그 앞뒤 문단 pp.322–323; 2.3.1 The volumetric barrier p.251; 5.3.6 IPMs for LPs and SDPs p.328"
    checked: original
    note: "국소 노름은 이 절의 것이다. 정의는 출처와 글자가 다르다. Definition 5.1 은 세 번 연속미분가능한 볼록함수의 세 번째 미분을 국소 노름의 세제곱으로 누르는 조건이고, 그 상수가 2 인 것을 standard self-concordant 라 한다. 이 항목은 세 번째 미분을 쓰지 않고 두 점의 국소 노름을 비교하는 조건으로 정의하며, 두 번 연속미분가능까지만 가정한다. 출처는 자기일치 함수의 주된 예로 음의 로그를 든다. 2.3.1 은 부등식의 방향이 반대인 다면체 {Ax > b} 에서 로그 장벽을 정하고 그 헤세 행렬을 적는다. 부호를 맞추면 (5)의 로그 장벽과 국소 노름의 식이다. 5.3.6 은 Rⁿ₊ 에서 음의 로그의 합을 든다."
  - ref: chewi-lectures-on-optimization
    loc: "13.1 Self-concordant analysis of Newton's method, Definition 13.2, 13.3 과 그 아래 문단 p.129, Example 13.4, Definition 13.5 p.130, Lemma 13.6 pp.130–131, 13.3 Barrier calculus and applications, Proposition 13.11 p.135, Example 13.14 p.136"
    checked: original
    note: "국소 노름은 Definition 13.2 이다. Definition 13.3 은 세 번째 미분으로 쓴 조건으로 자기일치를 정의하고, 이 항목의 정의가 요구하는 두 가지(가까운 점이 정의역에 든다는 것과 국소 노름의 비교)는 Lemma 13.6 의 2 와 4 로 끌어낸다. Definition 13.5 의 Dikin ellipsoid 에서 반지름을 1 로 둔 것이 이 항목의 (a)가 정의역에 들기를 요구하는 점들의 집합이다. 이 항목은 그 결론 쪽을 정의로 삼는다. (3)의 (i)은 Example 13.4 의 함수를 이 정의로 다시 확인한 것이고, 이차함수는 13.3 아래 문단이 언급한다. Proposition 13.11 은 합과 아핀 사상과의 합성을 장벽에 대하여 적고 증명하지 않는다. (4)의 (ii), (iii)은 자기일치 함수에 대한 것이고 증명은 이 항목의 정의에서 바로 한다. (5)의 함수는 Example 13.14 의 1 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]], 볼록집합과 볼록함수는 [[convex-set|볼록집합]]과 [[convex-function|볼록함수]]의 것이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{Hess} f$는 [[hessian-matrix|헤세 행렬]], 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이다. $D \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 볼록집합이고 $f : D \to \mathbb{R}$는 두 번 연속미분가능한 볼록함수이다.

**국소 노름.** $x \in D$, $v \in \mathbb{R}^n$일 때 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $\langle \operatorname{Hess} f(x)v, v \rangle \ge 0$이다.
$$
\lVert v \rVert_x = \sqrt{\langle \operatorname{Hess} f(x)v, v \rangle}
$$
를 $f$가 $x$에서 정하는 $v$의 **국소 노름**(local norm)이라 한다. 함수를 밝힐 때는 $\lVert v \rVert_{f,x}$로 쓴다. $v \ne 0_{\mathbb{R}^n}$이어도 $\lVert v \rVert_x = 0$일 수 있다.

**자기일치 함수.** $f$가 **자기일치 함수**(self-concordant function)인 것은 정확히, 모든 $x \in D$와 $r = \lVert y - x \rVert_x < 1$인 모든 $y \in \mathbb{R}^n$에 대하여 다음 둘이 성립할 때이다.

- (a) $y \in D$이다.
- (b) 모든 $v \in \mathbb{R}^n$에서
  $$
  (1 - r)\lVert v \rVert_x \le \lVert v \rVert_y \le \frac{\lVert v \rVert_x}{1 - r}
  $$
  이다.

모든 $x \in D$에서 $\operatorname{Hess} f(x)$가 양의 정부호이면 $f$가 **비퇴화**(nondegenerate)라 한다.

**$\mathbb{R}$ 위의 함수.** $D$가 열린집합인 구간이고 $u : D \to \mathbb{R}$가 $2$번 미분가능하며 $u''$이 연속이면, $x$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말들을 쓴다. 이때 $u$가 볼록이면 $\lVert v \rVert_x = \sqrt{u''(x)}\,|v|$이다.

다음이 성립한다. (1)에서는 $f$가 자기일치라고 가정하지 않는다.

1. (국소 노름의 성질) $x \in D$, $v, w \in \mathbb{R}^n$이고 $\alpha$가 실수라 하자.
   - (i) $\lVert \alpha v \rVert_x = |\alpha|\,\lVert v \rVert_x$이고 $\lVert v + w \rVert_x \le \lVert v \rVert_x + \lVert w \rVert_x$이며 $|\langle \operatorname{Hess} f(x)v, w \rangle| \le \lVert v \rVert_x\lVert w \rVert_x$이다. $\lVert v \rVert_x = 0$인 것은 정확히 $\operatorname{Hess} f(x)v = 0_{\mathbb{R}^n}$일 때이다.
   - (ii) $\operatorname{Hess} f(x)$가 양의 정부호이면, 모든 $v \in \mathbb{R}^n$에서 $\lVert v \rVert_x \ge c\lVert v \rVert$인 양수 $c$가 있다.
2. (퇴화한 방향) $f$가 자기일치라 하자.
   - (i) $x \in D$이고 $\lVert v \rVert_x = 0$이면, 모든 $y \in D$에서 $\lVert v \rVert_y = 0$이고 모든 실수 $t$에서 $y + tv \in D$이다.
   - (ii) $\operatorname{Hess} f(x)$가 양의 정부호인 $x \in D$가 하나라도 있으면 $f$는 비퇴화이다. $D$가 유계이면 $f$는 비퇴화이다.
3. (예)
   - (i) $\{x \in \mathbb{R} : x > 0\}$에서 $-\ln x$는 비퇴화 자기일치 함수이고 $\lVert v \rVert_x = |v|/x$이다.
   - (ii) $A$가 양의 준정부호인 $n \times n$ [[self-adjoint-map|대칭행렬]], $b \in \mathbb{R}^n$이고 $\beta$가 실수이면, $\mathbb{R}^n$에서 $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + \beta$는 자기일치 함수이고 $\lVert v \rVert_x = \sqrt{\langle Av, v \rangle}$이다. 특히 상수함수와 일차함수 $\langle b, x \rangle$는 자기일치이다.
4. (연산) $f$가 자기일치라 하자.
   - (i) $c \ge 1$, $a \in \mathbb{R}^n$이고 $\beta$가 실수이면 $cf(x) + \langle a, x \rangle + \beta$로 정한 함수 $g : D \to \mathbb{R}$는 자기일치이고 $\lVert v \rVert_{g,x} = \sqrt{c}\,\lVert v \rVert_{f,x}$이다.
   - (ii) $E \subseteq \mathbb{R}^n$이 열린 볼록집합이고 $g : E \to \mathbb{R}$가 자기일치이며 $D \cap E \ne \emptyset$이면, $D \cap E$에서 $f + g$는 자기일치이고 $\lVert v \rVert_{f+g,x}^2 = \lVert v \rVert_{f,x}^2 + \lVert v \rVert_{g,x}^2$이다.
   - (iii) $m$이 자연수이고 $A$가 $n \times m$ [[matrix|행렬]], $b \in \mathbb{R}^n$이며 $E = \{w \in \mathbb{R}^m : Aw + b \in D\}$가 공집합이 아니라 하자. $g(w) = f(Aw + b)$로 정한 $g : E \to \mathbb{R}$는 자기일치이고, 모든 $w \in E$, $v \in \mathbb{R}^m$에서 $\operatorname{Hess} g(w) = A^T\operatorname{Hess} f(Aw + b)A$, $\lVert v \rVert_{g,w} = \lVert Av \rVert_{f,Aw+b}$이다.
   - (iv) (i)과 (ii)의 $f$가 비퇴화이면 (i)의 $g$와 (ii)의 $f + g$는 비퇴화이다. (iii)의 $f$가 비퇴화이고 $A$의 열들이 [[linear-independence|일차독립]]이면 (iii)의 $g$는 비퇴화이다.
5. (로그 장벽) $m$이 자연수이고 $A$가 $i$번째 행이 $r_i$인 $m \times n$ 행렬, $b \in \mathbb{R}^m$이며
   $$
   \begin{aligned}
   &D = \{x \in \mathbb{R}^n : \\
   &\quad \text{모든 } i \text{에서 } \langle r_i, x \rangle < b_i\}
   \end{aligned}
   $$
   가 공집합이 아니라 하자. $s_i(x) = b_i - \langle r_i, x \rangle$로 쓰고
   $$
   \begin{aligned}
   F(x) &= -\ln s_1(x) - \cdots \\
   &\quad - \ln s_m(x)
   \end{aligned}
   $$
   로 정한 $F : D \to \mathbb{R}$를 부등식계 $Ax \le b$의 **로그 장벽**(logarithmic barrier)이라 한다.
   - (i) $D$는 $\{x : \text{모든 } i \text{에서 } \langle r_i, x \rangle \le b_i\}$의 [[interior-and-closure|내부]]이다.
   - (ii) $F$는 자기일치이고
     $$
     \begin{aligned}
     \operatorname{grad} F(x) &= \frac{1}{s_1(x)}r_1 + \cdots \\
     &\quad + \frac{1}{s_m(x)}r_m, \\
     \lVert v \rVert_x^2 &= \frac{\langle r_1, v \rangle^2}{s_1(x)^2} + \cdots \\
     &\quad + \frac{\langle r_m, v \rangle^2}{s_m(x)^2}
     \end{aligned}
     $$
     이다.
   - (iii) $F$가 비퇴화인 것은 정확히 $r_1, \dots, r_m$이 $\mathbb{R}^n$을 [[linear-combination-and-span|생성]]할 때이다.
6. (배수의 한계) $c$가 양수일 때 $\{x \in \mathbb{R} : x > 0\}$에서 $-c\ln x$가 자기일치인 것은 정확히 $c \ge 1$일 때이다. 따라서 (4)의 (i)에서 $c \ge 1$을 $c > 0$으로 바꿀 수 없다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Open sets, convex sets, convex functions, twice continuous differentiability, the Hessian $\operatorname{Hess} f$, positive definiteness and the gradient $\operatorname{grad} f$ are as defined earlier. Let $D \subseteq \mathbb{R}^n$ be a nonempty open convex set and let $f : D \to \mathbb{R}$ be a twice continuously differentiable convex function.

**Local norm.** For $x \in D$ and $v \in \mathbb{R}^n$ we have $\langle \operatorname{Hess} f(x)v, v \rangle \ge 0$, since $f$ is convex. We call
$$
\lVert v \rVert_x = \sqrt{\langle \operatorname{Hess} f(x)v, v \rangle}
$$
the **local norm** of $v$ determined by $f$ at $x$, and write $\lVert v \rVert_{f,x}$ when the function has to be named. It can happen that $\lVert v \rVert_x = 0$ although $v \ne 0_{\mathbb{R}^n}$.

**Self-concordant functions.** $f$ is a **self-concordant function** if and only if, for every $x \in D$ and every $y \in \mathbb{R}^n$ with $r = \lVert y - x \rVert_x < 1$, both of the following hold.

- (a) $y \in D$.
- (b) For every $v \in \mathbb{R}^n$,
  $$
  (1 - r)\lVert v \rVert_x \le \lVert v \rVert_y \le \frac{\lVert v \rVert_x}{1 - r}.
  $$

We say that $f$ is **nondegenerate** if $\operatorname{Hess} f(x)$ is positive definite for every $x \in D$.

**Functions on $\mathbb{R}$.** If $D$ is an interval that is an open set and $u : D \to \mathbb{R}$ is twice differentiable with $u''$ continuous, we use these words after replacing $x$ by $xe_1 \in \mathbb{R}^1$. If $u$ is convex, then $\lVert v \rVert_x = \sqrt{u''(x)}\,|v|$.

The following hold. In (1) we do not assume that $f$ is self-concordant.

1. (Properties of the local norm) Let $x \in D$, $v, w \in \mathbb{R}^n$, and let $\alpha$ be a real number.
   - (i) $\lVert \alpha v \rVert_x = |\alpha|\,\lVert v \rVert_x$, $\lVert v + w \rVert_x \le \lVert v \rVert_x + \lVert w \rVert_x$, and $|\langle \operatorname{Hess} f(x)v, w \rangle| \le \lVert v \rVert_x\lVert w \rVert_x$. Moreover $\lVert v \rVert_x = 0$ if and only if $\operatorname{Hess} f(x)v = 0_{\mathbb{R}^n}$.
   - (ii) If $\operatorname{Hess} f(x)$ is positive definite, there is a positive number $c$ with $\lVert v \rVert_x \ge c\lVert v \rVert$ for all $v \in \mathbb{R}^n$.
2. (Degenerate directions) Let $f$ be self-concordant.
   - (i) If $x \in D$ and $\lVert v \rVert_x = 0$, then for every $y \in D$ we have $\lVert v \rVert_y = 0$ and $y + tv \in D$ for all real $t$.
   - (ii) If $\operatorname{Hess} f(x)$ is positive definite for at least one $x \in D$, then $f$ is nondegenerate. If $D$ is bounded, then $f$ is nondegenerate.
3. (Examples)
   - (i) On $\{x \in \mathbb{R} : x > 0\}$ the function $-\ln x$ is a nondegenerate self-concordant function, and $\lVert v \rVert_x = |v|/x$.
   - (ii) If $A$ is a positive semidefinite symmetric $n \times n$ matrix, $b \in \mathbb{R}^n$ and $\beta$ is real, then $\tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle + \beta$ is a self-concordant function on $\mathbb{R}^n$ and $\lVert v \rVert_x = \sqrt{\langle Av, v \rangle}$. In particular constant functions and linear functions $\langle b, x \rangle$ are self-concordant.
4. (Operations) Let $f$ be self-concordant.
   - (i) If $c \ge 1$, $a \in \mathbb{R}^n$ and $\beta$ is real, then the function $g : D \to \mathbb{R}$ given by $cf(x) + \langle a, x \rangle + \beta$ is self-concordant and $\lVert v \rVert_{g,x} = \sqrt{c}\,\lVert v \rVert_{f,x}$.
   - (ii) If $E \subseteq \mathbb{R}^n$ is an open convex set, $g : E \to \mathbb{R}$ is self-concordant and $D \cap E \ne \emptyset$, then $f + g$ is self-concordant on $D \cap E$ and $\lVert v \rVert_{f+g,x}^2 = \lVert v \rVert_{f,x}^2 + \lVert v \rVert_{g,x}^2$.
   - (iii) Let $m$ be a natural number, $A$ an $n \times m$ matrix, $b \in \mathbb{R}^n$, and suppose $E = \{w \in \mathbb{R}^m : Aw + b \in D\}$ is nonempty. Then $g : E \to \mathbb{R}$ defined by $g(w) = f(Aw + b)$ is self-concordant, and $\operatorname{Hess} g(w) = A^T\operatorname{Hess} f(Aw + b)A$ and $\lVert v \rVert_{g,w} = \lVert Av \rVert_{f,Aw+b}$ for all $w \in E$ and $v \in \mathbb{R}^m$.
   - (iv) If $f$ in (i) and (ii) is nondegenerate, then $g$ in (i) and $f + g$ in (ii) are nondegenerate. If $f$ in (iii) is nondegenerate and the columns of $A$ are linearly independent, then $g$ in (iii) is nondegenerate.
5. (Logarithmic barrier) Let $m$ be a natural number, $A$ an $m \times n$ matrix with $i$-th row $r_i$, $b \in \mathbb{R}^m$, and suppose that
   $$
   \begin{aligned}
   &D = \{x \in \mathbb{R}^n : \\
   &\quad \langle r_i, x \rangle < b_i \text{ for all } i\}
   \end{aligned}
   $$
   is nonempty. Write $s_i(x) = b_i - \langle r_i, x \rangle$. The function $F : D \to \mathbb{R}$ defined by
   $$
   \begin{aligned}
   F(x) &= -\ln s_1(x) - \cdots \\
   &\quad - \ln s_m(x)
   \end{aligned}
   $$
   is called the **logarithmic barrier** of the system $Ax \le b$.
   - (i) $D$ is the interior of $\{x : \langle r_i, x \rangle \le b_i \text{ for all } i\}$.
   - (ii) $F$ is self-concordant and
     $$
     \begin{aligned}
     \operatorname{grad} F(x) &= \frac{1}{s_1(x)}r_1 + \cdots \\
     &\quad + \frac{1}{s_m(x)}r_m, \\
     \lVert v \rVert_x^2 &= \frac{\langle r_1, v \rangle^2}{s_1(x)^2} + \cdots \\
     &\quad + \frac{\langle r_m, v \rangle^2}{s_m(x)^2}.
     \end{aligned}
     $$
   - (iii) $F$ is nondegenerate if and only if $r_1, \dots, r_m$ span $\mathbb{R}^n$.
6. (Limit on multiples) For a positive number $c$, the function $-c\ln x$ on $\{x \in \mathbb{R} : x > 0\}$ is self-concordant if and only if $c \ge 1$. Hence $c \ge 1$ in (4)(i) cannot be replaced by $c > 0$.
:::

## 직관

뉴턴 방법은 함수를 한 점 가까이에서 이차함수로 바꾸어 그 이차함수의 바닥으로 뛰는 방법입니다. 얼마나 멀리 뛰어도 되는지는 이차함수의 휘어짐, 곧 헤세 행렬이 얼마나 천천히 바뀌는지에 달려 있습니다. "천천히"를 재려면 자가 필요합니다. 보통의 노름으로 재면 좌표의 단위를 바꿀 때마다 값이 달라집니다. 국소 노름은 함수 자신의 휘어짐을 자로 씁니다. 많이 휜 방향으로 한 걸음은 길게, 덜 휜 방향으로 한 걸음은 짧게 잽니다. 단위를 바꾸면 자도 같이 바뀌므로 잰 값은 그대로입니다((4)의 (iii)).

자는 점마다 다릅니다. 자기일치는 이웃한 두 점의 자가 서로 크게 어긋나지 않는다는 약속입니다. $x$의 자로 재어 거리가 $r < 1$인 점 $y$에서는, 같은 벡터를 $y$의 자로 다시 재어도 $1 - r$배와 $1/(1 - r)$배 사이입니다. 지도에 비유하면 곳곳의 축척이 달라도 가까운 두 곳의 축척은 비슷하다는 조건입니다. 벡터의 길이가 지도 위의 길이, 점마다 다른 축척이 헤세 행렬에 해당합니다.

조건 (a)는 가장자리에 관한 약속입니다. $x$를 중심으로 국소 노름이 $1$보다 작은 점 전체를 그리면 (비퇴화일 때) 타원체이고, (a)는 이 타원체가 정의역을 벗어나지 않는다고 말합니다. $-\ln x$에서는 이 집합이 구간 $(0, 2x)$입니다. $0$에 다가갈수록 자가 촘촘해져서, 자로 한 칸을 다 가지 않는 한 벽을 넘지 못합니다. 로그 장벽 (5)는 부등식마다 이런 벽을 하나씩 세워 더한 것입니다.

:::remark[세 번째 미분으로 쓰는 정의]
최적화 책에서 자기일치 함수는 보통 세 번째 미분으로 정의합니다. 한 변수에서는 $|u'''(x)| \le 2u''(x)\sqrt{u''(x)}$라는 조건입니다. 이 항목의 정의는 그것과 글자가 다릅니다. 그 정의에 가장자리에서 함수값이 끝없이 커진다는 가정을 더하면 (a)와 (b)가 결론으로 나오는데, 여기서는 이 두 결론을 곧바로 정의로 삼았습니다. 그래서 세 번 미분가능하다고 가정하지 않습니다. 이 강의에서 "자기일치"는 늘 이 항목의 뜻입니다.
:::

## 성질의 증명

:::proof
"일계 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 번호이다. $\operatorname{Hess} f(x)$는 [[hessian-matrix|헤세 행렬]]의 (2)에 의해 대칭행렬이고, 볼록함수의 헤세 행렬이므로 양의 준정부호이다.

**$\mathbb{R}$ 위의 함수.** $xe_1$에서의 값이 $u(x)$인 함수의 그래디언트는 일계의 진술에 의해 $u'(x)e_1$이므로 그 편도함수는 $u'(x)$이고, 같은 사실을 $u'$에 쓰면 이계 편도함수는 $u''(x)$이다. $u$, $u'$, $u''$은 연속이고 $x$를 $xe_1$로 보내는 사상은 거리를 보존하므로 이 함수는 두 번 연속미분가능하고 헤세 행렬은 성분이 $u''(x)$인 $1 \times 1$ 행렬이다. 따라서 $\lVert ve_1 \rVert_x = \sqrt{u''(x)v^2}$이다.

**(1)의 (i).** 첫 등식은 $\langle \operatorname{Hess} f(x)(\alpha v), \alpha v \rangle = \alpha^2\langle \operatorname{Hess} f(x)v, v \rangle$에서 나온다. 셋째 부등식과 마지막 문장은 [[semidefinite-cauchy-schwarz|⟨Bx, x⟩ ≥ 0 인 대칭행렬의 코시–슈바르츠 부등식]]의 (1), (2)이다. 따라서
$$
\begin{aligned}
\lVert v + w \rVert_x^2 &= \lVert v \rVert_x^2 + \lVert w \rVert_x^2 \\
&\quad + 2\langle \operatorname{Hess} f(x)v, w \rangle \\
&\le (\lVert v \rVert_x + \lVert w \rVert_x)^2
\end{aligned}
$$
이다.

**(1)의 (ii).** 양의 정부호 행렬의 (3)의 (i)에 의해, $v \ne 0_{\mathbb{R}^n}$에서 $\langle \operatorname{Hess} f(x)v, v \rangle\langle v, v \rangle^{-1}$의 값 전체([[rayleigh-quotient|레일리 몫]])의 하한 $\mu$는 양수이다. $c = \sqrt{\mu}$로 두면 된다. $v = 0_{\mathbb{R}^n}$이면 두 쪽이 모두 $0$이다.

**(2)의 (i).** $y \in D$라 하고, $0 \le t \le 1$에서 $z_t = (1 - t)x + ty$, $q(t) = \lVert v \rVert_{z_t}^2$으로 두자. $D$가 볼록이므로 $z_t \in D$이고, 헤세 행렬의 (3)의 (iii)에 의해 $q$는 연속이다. $[0, t]$에서 $q$의 값이 모두 $0$인 $t \in [0, 1]$ 전체의 집합 $S$는 $0$을 품고 위로 유계이므로 [[least-upper-bound-property|상한]] $\tau$를 갖는다. $0 \le t < \tau$인 모든 $t$에서 $q(t) = 0$이고 $q$가 연속이므로 $q(\tau) = 0$이다($\tau = 0$이면 가정이다). $\tau < 1$이라 하자. 양수 $\delta$를 $\tau + \delta \le 1$이고 $\delta\lVert y - x \rVert_{z_\tau} < 1$이게 잡으면, $\tau \le t \le \tau + \delta$에서 $\lVert z_t - z_\tau \rVert_{z_\tau} = (t - \tau)\lVert y - x \rVert_{z_\tau} < 1$이므로 (b)의 오른쪽 부등식에 의해 $q(t) = 0$이다. 그러면 $\tau + \delta \in S$가 되어 $\tau$가 상한이라는 것에 어긋난다. 따라서 $\tau = 1$이고 $\lVert v \rVert_y = 0$이다. 이제 실수 $t$에 대하여 $\lVert (y + tv) - y \rVert_y = |t|\,\lVert v \rVert_y = 0 < 1$이므로 (a)에 의해 $y + tv \in D$이다.

**(2)의 (ii).** $f$가 비퇴화가 아니면 $\lVert v \rVert_y = 0$인 $y \in D$와 $v \ne 0_{\mathbb{R}^n}$이 있다. (i)에 의해 모든 $x \in D$에서 $\lVert v \rVert_x = 0$이므로 $\operatorname{Hess} f(x)$가 양의 정부호인 $x$는 없다. 또 모든 실수 $t$에서 $y + tv \in D$이고 $\lVert tv \rVert = |t|\,\lVert v \rVert$는 얼마든지 커지므로 $D$는 유계가 아니다.

**(3)의 (i).** $u(x) = -\ln x$이면 [[natural-logarithm|자연로그]]의 (2)와 [[derivative-rules|미분의 규칙]]의 (5)에 의해 $u'(x) = -x^{-1}$, $u''(x) = x^{-2} > 0$이고 $u''$은 연속이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (ii)에 의해 $u$는 볼록이고 $\lVert v \rVert_x = |v|x^{-1}$이다. $r = |y - x|x^{-1} < 1$이면 $(1 - r)x \le y \le (1 + r)x$이므로 $y > 0$, 곧 (a)가 성립한다. 또
$$
\frac{|v|}{(1 + r)x} \le \frac{|v|}{y} \le \frac{|v|}{(1 - r)x}
$$
이고, $(1 - r)(1 + r) \le 1$에서 $1 - r \le (1 + r)^{-1}$이므로 (b)가 성립한다.

**(3)의 (ii).** 일계 (1)의 (iv)에 의해 그래디언트는 $Ax + b$이고, 그 $\ell$번째 성분의 $k$번째 편도함수는 $A$의 $(\ell, k)$ 성분이다([[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)). 곧 헤세 행렬은 모든 점에서 $A$이고, 함수는 볼록이다. 국소 노름이 점에 따라 달라지지 않으므로 (b)는 $1 - r \le 1 \le (1 - r)^{-1}$에서 나오고, 정의역이 $\mathbb{R}^n$이므로 (a)도 성립한다.

**(4)의 (i).** [[second-partial-derivatives|이계 편도함수]]의 (3), (4)에 의해 $g$는 두 번 연속미분가능하고 $\operatorname{Hess} g = c\operatorname{Hess} f$이다. 볼록함수의 (2)의 (i)과 (5)의 (i)에 의해 $g$는 볼록이고, 국소 노름의 식이 나온다. $R = \lVert y - x \rVert_{g,x} < 1$이고 $r = \lVert y - x \rVert_{f,x}$이면 $c \ge 1$이므로 $r \le \sqrt{c}\,r = R < 1$이다. 따라서 $y \in D$이고, $f$의 (b)와 $1 - R \le 1 - r$, $(1 - r)^{-1} \le (1 - R)^{-1}$에서
$$
\begin{aligned}
(1 - R)\lVert v \rVert_{f,x} &\le \lVert v \rVert_{f,y} \\
&\le (1 - R)^{-1}\lVert v \rVert_{f,x}
\end{aligned}
$$
이다. $\sqrt{c}$를 곱하면 $g$의 (b)이다.

**(4)의 (ii).** $D \cap E$는 열린 볼록집합이고, 볼록함수의 (2)와 이계 편도함수의 (3)에 의해 $f + g$는 두 번 연속미분가능한 볼록함수이며 $\operatorname{Hess}(f + g) = \operatorname{Hess} f + \operatorname{Hess} g$이다. 이것이 국소 노름의 식이다. $r = \lVert y - x \rVert_{f+g,x} < 1$이면 $r_f = \lVert y - x \rVert_{f,x}$와 $r_g = \lVert y - x \rVert_{g,x}$는 $r_f^2 + r_g^2 = r^2$을 만족하므로 모두 $r$ 이하이다. 따라서 $y \in D$이고 $y \in E$이다. $f$와 $g$의 (b)를 제곱하고 $1 - r \le 1 - r_f$, $1 - r \le 1 - r_g$를 쓰면
$$
\begin{aligned}
(1 - r)^2\lVert v \rVert_{f,x}^2 &\le \lVert v \rVert_{f,y}^2 \\
&\le (1 - r)^{-2}\lVert v \rVert_{f,x}^2
\end{aligned}
$$
이고 $g$에서도 같다. 두 줄을 더하고 제곱근을 취하면 $f + g$의 (b)이다.

**(4)의 (iii).** $w_0 \in E$이고 $\rho$가 $B(Aw_0 + b, \rho) \subseteq D$인 양수이면, [[operator-norm|연산자 노름]]의 (2)에 의해 $\lVert A(w - w_0) \rVert \le M\lVert w - w_0 \rVert$인 양수 $M$이 있으므로 $B(w_0, \rho/M) \subseteq E$이다. 곧 $E$는 열린집합이고, 볼록함수의 (2)의 (iii)에 의해 볼록집합이며 $g$는 볼록이다.

$A$의 $(i, \ell)$ 성분을 $a_{i,\ell}$로 쓰자. 일계 (1)의 (iii)에 의해 $g$는 미분가능하고
$$
\begin{aligned}
\partial_\ell g(w) &= a_{1,\ell}\,\partial_1 f(Aw + b) + \cdots \\
&\quad + a_{n,\ell}\,\partial_n f(Aw + b)
\end{aligned}
$$
이다. $\partial_i f$는 헤세 행렬의 (1)에 의해 연속미분가능하므로 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (6)에 의해 $\partial_\ell g$도 연속미분가능하고, 헤세 행렬의 (1)에 의해 $g$는 두 번 연속미분가능하다. 일계 (1)의 (iii)을 $\partial_i f$에 쓰면 $\partial_k\partial_\ell g(w)$는 $a_{i,\ell}\,a_{j,k}\,\partial_j\partial_i f(Aw + b)$를 모든 $i, j \in \{1, \dots, n\}$에 대하여 더한 것이다. 이것은 $A^T\operatorname{Hess} f(Aw + b)A$의 $(\ell, k)$ 성분이다. [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해 $\lVert v \rVert_{g,w} = \lVert Av \rVert_{f,Aw+b}$이다.

$w \in E$, $w' \in \mathbb{R}^m$이고 $r = \lVert w' - w \rVert_{g,w} < 1$이라 하자. $x = Aw + b$, $y = Aw' + b$이면 $\lVert y - x \rVert_{f,x} = r$이므로 $y \in D$, 곧 $w' \in E$이고, $f$의 (b)에 $Av$를 넣으면 $g$의 (b)이다.

**(4)의 (iv).** $v \ne 0_{\mathbb{R}^n}$이면 (i)에서는 $\sqrt{c}\,\lVert v \rVert_{f,x} > 0$이고 (ii)에서는 $\lVert v \rVert_{f+g,x} \ge \lVert v \rVert_{f,x} > 0$이다. $A$의 열들이 일차독립이면 $v \ne 0_{\mathbb{R}^m}$일 때 $Av \ne 0_{\mathbb{R}^n}$이므로([[rank-of-a-matrix|행렬의 계수]]의 (2)) $\lVert Av \rVert_{f,Aw+b} > 0$이다.

**(5)의 (i).** 부등식이 모두 $\le$인 집합을 $P$라 하자. $D$는 $P$에 포함되고, 아래 (ii)의 증명에서 보듯 열린집합이므로 $D \subseteq \operatorname{Int} P$이다. $x \in \operatorname{Int} P$이고 어떤 $i$에서 $\langle r_i, x \rangle = b_i$라 하자. $r_i = 0_{\mathbb{R}^n}$이면 $b_i = 0$이 되어 $D$가 공집합이다. $r_i \ne 0_{\mathbb{R}^n}$이면 모든 양수 $\varepsilon$에서 $\langle r_i, x + \varepsilon r_i \rangle = b_i + \varepsilon\lVert r_i \rVert^2 > b_i$이므로 $x$에 얼마든지 가까운 $P$ 밖의 점이 있다. 어느 쪽도 가정에 어긋나므로 $x \in D$이다.

**(5)의 (ii).** $i$번째 행만 보자. 행이 $-r_i$ 하나인 $1 \times n$ 행렬과 $b_ie_1 \in \mathbb{R}^1$에 (3)의 (i)과 (4)의 (iii)을 쓰면, $D_i = \{x : \langle r_i, x \rangle < b_i\}$는 열린 볼록집합이고 거기에서 $-\ln s_i(x)$는 자기일치이며 $\lVert v \rVert_x^2 = \langle r_i, v \rangle^2s_i(x)^{-2}$이다. 일계 (1)의 (iii)에 의해 그래디언트는 $-s_i(x)^{-1}(-r_i) = s_i(x)^{-1}r_i$이다. $D = D_1 \cap \cdots \cap D_m$이 공집합이 아니므로 앞의 몇 개만의 교집합도 공집합이 아니다. $m$에 관한 귀납법으로 (4)의 (ii)와 일계 (1)의 (ii)를 쓰면 결론이다.

**(5)의 (iii).** (ii)에 의해 $\lVert v \rVert_x = 0$인 것은 정확히 모든 $i$에서 $\langle r_i, v \rangle = 0$, 곧 $Av = 0_{\mathbb{R}^m}$일 때이다. 따라서 $F$가 비퇴화인 것은 정확히 $Av = 0_{\mathbb{R}^m}$인 $v$가 $0_{\mathbb{R}^n}$뿐일 때이고, 행렬의 계수의 (2)에 의해 이것은 $\operatorname{rank} A = n$과 같다. [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 이것은 $\operatorname{rank} A^T = n$과 같고, 행렬의 계수의 (3)에 의해 $A^T$의 열 $r_1, \dots, r_m$이 $\mathbb{R}^n$을 생성한다는 것과 같다.

**(6).** $c \ge 1$이면 (3)의 (i)과 (4)의 (i)에 의해 자기일치이다. $0 < c < 1$이면 $x = 1$, $y = 0$에서 국소 노름은 $\sqrt{c}\,|0 - 1| = \sqrt{c} < 1$이지만 $0$은 정의역에 없으므로 (a)가 성립하지 않는다.
:::

## 예시와 반례

:::example[구간의 두 끝에 세운 벽]
$n = 1$에서 $-x < 1$, $x < 1$인 부등식계의 로그 장벽은 구간 $(-1, 1)$에서 $F(x) = -\ln(1 + x) - \ln(1 - x)$입니다. (5)의 (ii)에서 $\lVert v \rVert_0^2 = v^2 + v^2 = 2v^2$이므로, $0$에서 국소 노름이 $1$보다 작은 점은 $|y| < 1/\sqrt{2}$인 점입니다. 이 구간은 정의역 안에 들어 있습니다. $x = 1/2$에서는 $\lVert v \rVert_x^2 = \tfrac{4}{9}v^2 + 4v^2 = \tfrac{40}{9}v^2$이므로 $|y - \tfrac{1}{2}| < 3/\sqrt{40}$인 점, 곧 거리가 약 $0.474$보다 작은 점입니다. 벽 $1$까지의 거리 $0.5$보다 짧습니다.
:::

:::example[한 방향으로는 막히지 않은 장벽]
$\mathbb{R}^2$에서 부등식 $-x_1 < 0$ 하나의 로그 장벽은 $x_1 > 0$에서 $-\ln x_1$입니다. $r_1 = (-1, 0)$은 $\mathbb{R}^2$를 생성하지 않으므로 퇴화입니다. $v = (0, 1)$은 모든 점에서 국소 노름이 $0$이고, (2)의 (i)이 말하는 대로 어느 점에서 $v$ 방향으로 아무리 가도 정의역에 머뭅니다. 부등식 $-x_2 < 0$을 더하면 $-\ln x_1 - \ln x_2$가 되고 비퇴화입니다.
:::

:::counterexample[가장자리에 벽이 없는 영함수]
열린구간 $(0, 1)$에서 값이 $0$인 함수를 봅시다. 국소 노름은 모두 $0$이므로 (b)는 $0 \le 0 \le 0$이고, 세 번째 미분으로 쓴 조건 $|u'''| \le 2u''\sqrt{u''}$도 $0 \le 0$입니다. 그러나 $x = 1/2$과 $y = 2$에서 $\lVert y - x \rVert_x = 0 < 1$인데 $y$는 정의역에 없으므로 (a)가 깨집니다. 이 항목의 뜻으로는 자기일치가 아닙니다. 같은 영함수도 정의역이 $\mathbb{R}$이면 자기일치입니다.
:::

## 확인 질문

:::check[지수함수]
$\mathbb{R}$에서 $\exp(x)$는 자기일치 함수입니까?

---

아닙니다. $\lVert v \rVert_x = \exp(x/2)|v|$입니다. $\exp(x/2) = 1/4$인 $x$와 $y = x + 2$를 잡으면 $r = 2 \cdot \tfrac{1}{4} = \tfrac{1}{2}$입니다. 정의대로라면 $\lVert v \rVert_y \le 2\lVert v \rVert_x$여야 하지만, 실제 비는 $\exp(1)$이고 이것은 $2$보다 큽니다.
:::

:::check[두 배로 센 부등식]
부등식 $x < 1$을 두 번 적은 부등식계의 로그 장벽은 무엇입니까? 한 번 적은 것과 국소 노름은 어떻게 다릅니까?

---

$-2\ln(1 - x)$입니다. 정의역은 같지만 함수가 다릅니다. $\lVert v \rVert_x$는 $|v|/(1 - x)$의 $\sqrt{2}$배입니다. 로그 장벽은 집합이 아니라 부등식계를 어떻게 적었는지에 따라 정해집니다.
:::
