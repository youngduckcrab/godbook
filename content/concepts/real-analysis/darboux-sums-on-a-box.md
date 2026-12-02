---
title: 상자 위의 다르부 합
title_en: Darboux Sums on a Box
aliases: [상자 위의 다르부 하합, 상자 위의 다르부 상합, n차원 다르부 합, Darboux sums on a box, lower Darboux sum on a box, upper Darboux sum on a box]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 위의 유계함수 f 와 R 의 분할 𝐏 에 대해, 작은 상자마다 f 의 값의 하한과 상한을 그 부피와 곱해 첨수 열의 집합 위에서 더한 하합 L(𝐏, f) 와 상합 U(𝐏, f) 를 정의한다. R 의 부분집합 위의 하한·상한의 성질(부분집합, 합, 상수배, 진동), 다르부 합의 범위, 상합과 하합의 차, 상수함수와 가장 간단한 분할의 다르부 합을 함께 진술한다."
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, supremum-and-arithmetic, real-function-space, sum-over-a-finite-set, closed-box-in-rn, partition-of-a-box]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.1 소절, 다르부 합의 정의와 Proposition 10.1.2 (p.92–93)"
    checked: original
    note: "출처(p.92)는 닫힌 직사각형 R ⊂ ℝⁿ 위의 유계함수 f 와 작은 직사각형이 R_1, …, R_N 인 분할 P 에 대해 m_i = inf{f(x) : x ∈ R_i}, M_i = sup{f(x) : x ∈ R_i}, L(P, f) = Σ_{i=1}^N m_iV(R_i), U(P, f) = Σ_{i=1}^N M_iV(R_i) 로 정의하고 lower Darboux sum, upper Darboux sum 이라 부른다. 이 항목은 작은 상자를 늘어놓지 않고 첨수 열 α 로 불러 첨수 열의 집합 Λ(𝐏) 위의 합으로 정의하며, 분할을 굵은 𝐏 로 쓴다. 출처 Proposition 10.1.2(p.92–93)는 모든 x ∈ R 에서 m ≤ f(x) ≤ M 이면 m V(R) ≤ L(P, f) ≤ U(P, f) ≤ M V(R) 이라고 진술하고, m ≤ m_i ≤ M_i ≤ M 과 Σ V(R_i) = V(R) 로 증명한다. 이 항목의 (4)가 그것이고 증명도 같다. 출처는 Σ V(R_i) = V(R) 을 독자에게 남기며, 이 항목은 그것을 상자의 분할 항목의 (4)로 인용한다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Definition 7.1.4, trench_real_analysis.tex:31600–31629; Theorem 7.1.3, trench_real_analysis.tex:31532–31535; Example 7.1.2, trench_real_analysis.tex:31692–31712; 7.1절 연습문제 2, trench_real_analysis.tex:32754–32758"
    checked: original
    note: "Trench 의 Definition 7.1.4 는 상합을 S(P) = Σ_{j=1}^k M_jV(R_j), 하합을 s(P) = Σ_{j=1}^k m_jV(R_j) 로 쓴다. Example 7.1.2 는 [a, b] × [c, d] 위의 f(x, y) = x + y 에서 작은 직사각형 위의 최댓값과 최솟값을 모서리의 값 x_i + y_j, x_{i−1} + y_{j−1} 로 적는다. 예시 '세 좌표의 일차식'은 같은 발상(좌표마다 단조인 일차식이라 하한과 상한이 모서리에서의 값이다)이고, 7.1절 연습문제 2 의 (a)(줄 32754–32758, 일차식 3x + 2y 의 적분)도 일차식을 다룬다. 반례 '유계가 아닌 함수'는 Theorem 7.1.3(줄 31532–31535, 비퇴화 직사각형 위에서 유계가 아닌 함수는 적분가능하지 않다)과 같은 대상을 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 문장, 출처가 독자에게 남긴 단계의 증명). 자기 검토에서 경계 경우에서 거짓이던 설명 문장 4건과 메모 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
함수, 상 $f(D) = \{f(p) : p \in D\}$는 [[function|함수]]와 [[image-and-preimage]]의 것이고, 상계, 하계, 유계(집합에 대하여), 상한 $\sup$, 하한 $\inf$는 [[upper-bound-and-supremum]]의 것이며, 실수 $k$와 집합 $A$에 대한 집합 $kA$는 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 것이다. 절댓값은 [[absolute-value]]의 것이다. $\mathbb{R}^n$의 닫힌 상자와 그 부피 $\operatorname{vol}$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할 $\mathbf{P}$, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이며, 유한집합 위의 합 $\sum_{\alpha \in \Lambda(\mathbf{P})}$는 [[sum-over-a-finite-set]]의 것이다. 아래에서 $n$은 자연수이고 $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

**$R$ 위의 함수.** 함수 $f, g : R \to \mathbb{R}$와 실수 $k$에 대하여 $f + g$, $f - g$, $kf$는 $x \in R$에서의 값이 각각 $f(x) + g(x)$, $f(x) - g(x)$, $k\,f(x)$인 함수 $R \to \mathbb{R}$이고([[real-function-space]]의 (G)로 정한 함수), 값이 $k$인 상수함수는 모든 점에서의 값이 $k$인 함수 $R \to \mathbb{R}$이다.

**유계.** 함수 $f : R \to \mathbb{R}$가 **유계**(bounded)인 것은 정확히 집합 $f(R)$가 유계일 때이다.

**다르부 합.** $f : R \to \mathbb{R}$가 유계이고 $\mathbf{P}$가 $R$의 분할이라 하자. $\alpha \in \Lambda(\mathbf{P})$마다
$$
\begin{gathered}
m_\alpha = \inf f(R_\alpha), \\
M_\alpha = \sup f(R_\alpha)
\end{gathered}
$$
로 두고(아래 (1)에 의해 둘 다 있다)
$$
\begin{gathered}
L(\mathbf{P}, f) = \sum_{\alpha \in \Lambda(\mathbf{P})} m_\alpha \operatorname{vol}(R_\alpha), \\
U(\mathbf{P}, f) = \sum_{\alpha \in \Lambda(\mathbf{P})} M_\alpha \operatorname{vol}(R_\alpha)
\end{gathered}
$$
를 $f$의 $\mathbf{P}$에 대한 **다르부 하합**(lower Darboux sum)과 **다르부 상합**(upper Darboux sum)이라 한다. 둘을 함께 상자 위의 **다르부 합**이라 한다. $m_\alpha$, $M_\alpha$는 $\mathbf{P}$와 $f$에 따라 정해지고, 함수가 둘 이상이면 $m_\alpha(f)$, $M_\alpha(f)$로 쓴다. 굵은 글자의 분할을 받는 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$는 $[a, b]$의 분할(집합) $P$를 받는 1차원의 다르부 합 $L(P, g)$, $U(P, g)$와도, 직사각형 $I \times J$ 위의 다르부 합 $L(P, Q, f)$, $U(P, Q, f)$와도 다른 기호이다. $f$가 유계가 아니면 다르부 합을 정의하지 않는다.

다음이 성립한다. (1)–(3)에서 $f$, $g : R \to \mathbb{R}$는 유계이고 $D$는 $R$의 공집합이 아닌 부분집합이다.

1. (값의 집합의 하한과 상한)
   - (i) $f(D)$는 공집합이 아니고 유계이며, $\inf f(D)$와 $\sup f(D)$가 있다. $D$의 모든 점 $p$에서 $\inf f(D) \le f(p) \le \sup f(D)$이다.
   - (ii) 실수 $c$가 $D$의 모든 점 $p$에서 $c \le f(p)$를 만족하면 $c \le \inf f(D)$이고, 실수 $C$가 $D$의 모든 점 $p$에서 $f(p) \le C$를 만족하면 $\sup f(D) \le C$이다.
   - (iii) (부분집합) $A$가 $D$의 공집합이 아닌 부분집합이면 $\inf f(D) \le \inf f(A) \le \sup f(A) \le \sup f(D)$이다.
   - (iv) 함수 $h : R \to \mathbb{R}$가 유계인 것은 정확히 $R$의 모든 점 $p$에서 $|h(p)| \le \beta$인 실수 $\beta$가 있을 때이다.
2. (합, 상수배, 크기 비교) 실수 $k$에 대하여 $f + g$, $f - g$, $kf$는 유계이다. 그리고
   - (i) $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$이고 $\inf f(D) + \inf g(D) \le \inf (f + g)(D)$이다.
   - (ii) 집합의 등식 $(kf)(D) = k\,f(D)$가 성립한다. $0 < k$이면 $\sup (kf)(D) = k \sup f(D)$이고 $\inf (kf)(D) = k \inf f(D)$이다. $k < 0$이면 $\sup (kf)(D) = k \inf f(D)$이고 $\inf (kf)(D) = k \sup f(D)$이다. $k = 0$이면 $\sup (kf)(D) = \inf (kf)(D) = 0$이다.
   - (iii) $D$의 모든 점 $p$에서 $f(p) \le g(p)$이면 $\inf f(D) \le \inf g(D)$이고 $\sup f(D) \le \sup g(D)$이다.
3. (진동) 실수 $r$에 대하여 다음 세 조건은 서로 같은 말이다.
   - (i) $\sup f(D) - \inf f(D) \le r$이다.
   - (ii) $D$의 모든 점 $p$, $q$에서 $f(p) - f(q) \le r$이다.
   - (iii) $D$의 모든 점 $p$, $q$에서 $|f(p) - f(q)| \le r$이다.

   특히 $0 \le \sup f(D) - \inf f(D)$이다.

(4)–(6)에서 $f : R \to \mathbb{R}$는 유계이고 $\mathbf{P}$는 $R$의 분할이다.

4. (값과 하한·상한, 다르부 합의 범위) $\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$의 모든 점 $p$에서 $m_\alpha \le f(p) \le M_\alpha$이다. 실수 $m$, $M$이 $R$의 모든 점 $p$에서 $m \le f(p) \le M$을 만족하면, 모든 $\alpha$에서 $m \le m_\alpha \le M_\alpha \le M$이고
   $$
   \begin{aligned}
   &m \operatorname{vol}(R) \le L(\mathbf{P}, f) \\
   &\quad \le U(\mathbf{P}, f) \le M \operatorname{vol}(R)
   \end{aligned}
   $$
   이다. 특히 $m = \inf f(R)$, $M = \sup f(R)$로 둘 수 있다.
5. (상합과 하합의 차)
   $$
   \begin{aligned}
   &U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P})} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha)
   \end{aligned}
   $$
   이고, 이 값은 $0$ 이상이다.
6. (상수함수와 가장 간단한 분할) $f$가 값이 $k$인 상수함수이면 모든 $\alpha$에서 $m_\alpha = M_\alpha = k$이고 $L(\mathbf{P}, f) = U(\mathbf{P}, f) = k \operatorname{vol}(R)$이다. $\mathbf{P}$가 [[partition-of-a-box|상자의 분할]]의 (6)의 가장 간단한 분할이면 $L(\mathbf{P}, f) = \inf f(R) \cdot \operatorname{vol}(R)$이고 $U(\mathbf{P}, f) = \sup f(R) \cdot \operatorname{vol}(R)$이다.
:::

:::english
Functions, images $f(D) = \{f(p) : p \in D\}$, upper and lower bounds, boundedness of sets, $\sup$, $\inf$, the sets $kA$, and absolute values are as in the corresponding entries. Closed boxes in $\mathbb{R}^n$ and their volume $\operatorname{vol}$ are as in the entry on closed boxes in $\mathbb{R}^n$, partitions $\mathbf{P}$ of a box, sets of index sequences $\Lambda(\mathbf{P})$ and subboxes $R_\alpha$ are as in the entry on partitions of a box, and sums $\sum_{\alpha \in \Lambda(\mathbf{P})}$ over finite sets are as in the entry on sums over a finite set. Below, $n$ is a natural number and $R$ is a nondegenerate closed box in $\mathbb{R}^n$.

**Functions on $R$.** For functions $f, g : R \to \mathbb{R}$ and a real number $k$, $f + g$, $f - g$, $kf$ are the functions $R \to \mathbb{R}$ whose values at $x \in R$ are $f(x) + g(x)$, $f(x) - g(x)$, $k\,f(x)$ respectively, and the constant function with value $k$ is the function $R \to \mathbb{R}$ with value $k$ at every point.

**Boundedness.** A function $f : R \to \mathbb{R}$ is **bounded** exactly when the set $f(R)$ is bounded.

**Darboux sums.** Let $f : R \to \mathbb{R}$ be bounded and $\mathbf{P}$ a partition of $R$. For each $\alpha \in \Lambda(\mathbf{P})$ put
$$
\begin{gathered}
m_\alpha = \inf f(R_\alpha), \\
M_\alpha = \sup f(R_\alpha)
\end{gathered}
$$
(both exist by (1) below), and call
$$
\begin{gathered}
L(\mathbf{P}, f) = \sum_{\alpha \in \Lambda(\mathbf{P})} m_\alpha \operatorname{vol}(R_\alpha), \\
U(\mathbf{P}, f) = \sum_{\alpha \in \Lambda(\mathbf{P})} M_\alpha \operatorname{vol}(R_\alpha)
\end{gathered}
$$
the **lower Darboux sum** and **upper Darboux sum** of $f$ for $\mathbf{P}$. Together they are called the **Darboux sums** on the box. $m_\alpha$, $M_\alpha$ depend on $\mathbf{P}$ and $f$; when there are several functions we write $m_\alpha(f)$, $M_\alpha(f)$. The symbols $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, which take a partition in bold, differ from the one-dimensional Darboux sums $L(P, g)$, $U(P, g)$ taking a partition (a set) $P$ of $[a, b]$, and from the Darboux sums $L(P, Q, f)$, $U(P, Q, f)$ on a rectangle $I \times J$. If $f$ is not bounded, Darboux sums are not defined.

The following hold. In (1)–(3), $f$, $g : R \to \mathbb{R}$ are bounded and $D$ is a nonempty subset of $R$.

1. (Infimum and supremum of a set of values)
   - (i) $f(D)$ is nonempty and bounded, and $\inf f(D)$ and $\sup f(D)$ exist. For every point $p$ of $D$, $\inf f(D) \le f(p) \le \sup f(D)$.
   - (ii) If a real number $c$ satisfies $c \le f(p)$ for every point $p$ of $D$, then $c \le \inf f(D)$; if a real number $C$ satisfies $f(p) \le C$ for every point $p$ of $D$, then $\sup f(D) \le C$.
   - (iii) (Subsets) If $A$ is a nonempty subset of $D$, then $\inf f(D) \le \inf f(A) \le \sup f(A) \le \sup f(D)$.
   - (iv) A function $h : R \to \mathbb{R}$ is bounded exactly when there is a real number $\beta$ with $|h(p)| \le \beta$ for every point $p$ of $R$.
2. (Sums, scalar multiples, comparison) For a real number $k$, $f + g$, $f - g$, $kf$ are bounded, and
   - (i) $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$ and $\inf f(D) + \inf g(D) \le \inf (f + g)(D)$.
   - (ii) The equality of sets $(kf)(D) = k\,f(D)$ holds. If $0 < k$, then $\sup (kf)(D) = k \sup f(D)$ and $\inf (kf)(D) = k \inf f(D)$. If $k < 0$, then $\sup (kf)(D) = k \inf f(D)$ and $\inf (kf)(D) = k \sup f(D)$. If $k = 0$, then $\sup (kf)(D) = \inf (kf)(D) = 0$.
   - (iii) If $f(p) \le g(p)$ for every point $p$ of $D$, then $\inf f(D) \le \inf g(D)$ and $\sup f(D) \le \sup g(D)$.
3. (Oscillation) For a real number $r$ the following three conditions are equivalent.
   - (i) $\sup f(D) - \inf f(D) \le r$.
   - (ii) $f(p) - f(q) \le r$ for all points $p$, $q$ of $D$.
   - (iii) $|f(p) - f(q)| \le r$ for all points $p$, $q$ of $D$.

   In particular $0 \le \sup f(D) - \inf f(D)$.

In (4)–(6), $f : R \to \mathbb{R}$ is bounded and $\mathbf{P}$ is a partition of $R$.

4. (Values and infima and suprema; range of the Darboux sums) If $\alpha \in \Lambda(\mathbf{P})$, then $m_\alpha \le f(p) \le M_\alpha$ for every point $p$ of $R_\alpha$. If real numbers $m$, $M$ satisfy $m \le f(p) \le M$ for every point $p$ of $R$, then $m \le m_\alpha \le M_\alpha \le M$ for all $\alpha$ and
   $$
   \begin{aligned}
   &m \operatorname{vol}(R) \le L(\mathbf{P}, f) \\
   &\quad \le U(\mathbf{P}, f) \le M \operatorname{vol}(R).
   \end{aligned}
   $$
   In particular one may take $m = \inf f(R)$ and $M = \sup f(R)$.
5. (Difference of upper and lower sums)
   $$
   \begin{aligned}
   &U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
   &\quad = \sum_{\alpha \in \Lambda(\mathbf{P})} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha),
   \end{aligned}
   $$
   and this value is at least $0$.
6. (Constant functions and the simplest partition) If $f$ is the constant function with value $k$, then $m_\alpha = M_\alpha = k$ for all $\alpha$ and $L(\mathbf{P}, f) = U(\mathbf{P}, f) = k \operatorname{vol}(R)$. If $\mathbf{P}$ is the simplest partition of (6) of the entry on partitions of a box, then $L(\mathbf{P}, f) = \inf f(R) \cdot \operatorname{vol}(R)$ and $U(\mathbf{P}, f) = \sup f(R) \cdot \operatorname{vol}(R)$.
:::

## 직관

1차원의 다르부 합은 작은 구간마다 바닥 높이와 천장 높이로 기둥을 세워 넓이를 어림했고, 직사각형 위의 다르부 합은 작은 직사각형마다 상자를 세워 부피를 어림했습니다. $\mathbb{R}^n$의 상자 위에서도 같습니다. 작은 상자 $R_\alpha$마다 그 위에서 $f$의 값이 내려가는 바닥 $m_\alpha$와 올라가는 천장 $M_\alpha$를 그 작은 상자의 부피에 곱하고, 모든 작은 상자에서 더합니다. 비유와 정의가 맞는 곳은 "바닥과 천장이 작은 상자 전체에서의 하한과 상한"이라는 점입니다. 한 점의 값이 아니어서, 작은 상자의 경계 위의 점 하나에서만 다른 값도 그 작은 상자의 바닥이나 천장을 바꿀 수 있습니다(아래 첫째 예시).

작은 상자를 한 줄로 늘어놓지 않고 첨수 열의 집합 위에서 더하므로, "어떤 순서로 더하는가"를 정할 필요가 없습니다. 유한집합 위의 합은 늘어놓는 방법에 무관하기 때문입니다([[sum-over-a-finite-set|유한집합 위의 합]]의 (1)).

(4)는 함수의 값이 $m$과 $M$ 사이에 있으면 하합과 상합도 "바닥이 $m$인 상자"와 "천장이 $M$인 상자"의 부피 사이에 있다는 말입니다. 그 상자의 부피가 $m \operatorname{vol}(R)$, $M \operatorname{vol}(R)$인 것은 작은 상자의 부피의 합이 $R$의 부피이기 때문입니다.

## 증명

:::idea
값의 집합의 하한·상한에 관한 (1)–(3)은 집합의 하한·상한의 정의와 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 사실로 보인다. (4)–(6)은 유한집합 위의 합의 선형성과 단조성을 작은 상자마다의 부등식에 쓰고, 작은 상자의 부피의 합이 $\operatorname{vol}(R)$라는 것을 쓴다.
:::

:::hint
(4): 각 작은 상자에서 $m\operatorname{vol}(R_\alpha) \le m_\alpha \operatorname{vol}(R_\alpha)$이다. 부피가 양수이기 때문이다.
:::

:::proof
"순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이며, "합 ($n$)"은 [[sum-over-a-finite-set]]의 번호, "상자 분할 ($n$)"은 [[partition-of-a-box]]의 번호이다. 하한과 상한의 정의는 [[upper-bound-and-supremum]]의 것이다: $\inf E$는 $E$의 하계이고 $E$의 모든 하계 이상이며, $\sup E$는 $E$의 상계이고 $E$의 모든 상계 이하이다.

**정의가 뜻을 갖는다는 것.** 상자 분할 (2)에 의해 $R_\alpha$는 $R$의 공집합이 아닌 부분집합이고([[closed-box-in-rn]]의 (1)) $0 < \operatorname{vol}(R_\alpha)$이므로, (1)의 (i)에 의해 $m_\alpha$와 $M_\alpha$가 하나씩 정해진다. 상자 분할 (1)의 (iv)에 의해 $\Lambda(\mathbf{P})$는 유한집합이므로 두 합이 정해진다.

**1의 증명.** (i): $f$가 유계이므로 $f(R)$의 상계 $\beta_1$과 하계 $\beta_2$가 있다. $D \subseteq R$이므로 $f(D) \subseteq f(R)$이고, $\beta_1$, $\beta_2$는 $f(D)$의 상계와 하계이다. $D$의 원소 $p$가 있으므로 $f(p) \in f(D)$이고 $f(D)$는 공집합이 아니다. [[least-upper-bound-property]]의 (U)에 의해 $\sup f(D)$가 있고, [[infimum-exists]]의 (4)에 의해 $\inf f(D)$가 있다. $p \in D$이면 $f(p) \in f(D)$이므로 하계와 상계의 정의에 의해 $\inf f(D) \le f(p) \le \sup f(D)$이다.

(ii): $c$는 $f(D)$의 하계이므로 하한의 정의에 의해 $c \le \inf f(D)$이고, $C$는 상계이므로 $\sup f(D) \le C$이다.

(iii): $A \subseteq D$이므로 $f(A) \subseteq f(D)$이고 $f(A)$는 공집합이 아니다. [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (4)를 $f(A) \subseteq f(D)$에 쓰면 $\sup f(A) \le \sup f(D)$이고 $\inf f(D) \le \inf f(A)$이다. 가운데 부등식은 $A$의 원소 $p$에서 (i)을 $A$에 쓴 $\inf f(A) \le f(p) \le \sup f(A)$와 순서 (1)의 (v)에서 나온다.

(iv): $h(R)$가 유계이면 상계 $\beta_1$과 하계 $\beta_2$가 있다. $\beta = \max\{|\beta_1|, |\beta_2|\}$로 두면, $R$의 점 $p$에서 [[absolute-value]]의 (6), (10)과 순서 (1)의 (v)에 의해 $h(p) \le \beta_1 \le |\beta_1| \le \beta$이고, 같은 (6)과 순서 (3)의 (iii)에 의해 $-\beta \le -|\beta_2| \le \beta_2 \le h(p)$이다. [[absolute-value]]의 (7)에 의해 $|h(p)| \le \beta$이다. 거꾸로 모든 점에서 $|h(p)| \le \beta$이면 같은 (7)에 의해 $-\beta \le h(p) \le \beta$이므로 $\beta$와 $-\beta$가 $h(R)$의 상계와 하계이다.

**2의 증명.** 유계: (1)의 (iv)에 의해 모든 점 $p$에서 $|f(p)| \le \beta$이고 $|g(p)| \le \gamma$인 실수 $\beta$, $\gamma$가 있다. [[triangle-inequality]]의 (1)과 (3), 순서 (2)의 (iii)에 의해 $|f(p) + g(p)| \le |f(p)| + |g(p)| \le \beta + \gamma$이고 $|f(p) - g(p)| \le |f(p)| + |g(p)| \le \beta + \gamma$이며, [[absolute-value]]의 (4), (2)와 순서 (4)의 (iii)에 의해 $|k\,f(p)| = |k|\,|f(p)| \le |k|\,\beta$이다. (1)의 (iv)에 의해 $f + g$, $f - g$, $kf$는 유계이다.

(i): $D$의 점 $p$에서 (1)의 (i)과 순서 (2)의 (iii)에 의해 $(f + g)(p) = f(p) + g(p) \le \sup f(D) + \sup g(D)$이므로, (1)의 (ii)에 의해 $\sup (f + g)(D) \le \sup f(D) + \sup g(D)$이다. 같은 방식으로 $\inf f(D) + \inf g(D) \le f(p) + g(p)$에서 둘째 부등식이 나온다.

(ii): 실수 $t$에 대하여, $t \in (kf)(D)$인 것은 정확히 $t = k\,f(p)$인 $p \in D$가 있을 때이고, 이것은 정확히 $t = ku$인 $u \in f(D)$가 있을 때, 곧 $t \in k\,f(D)$일 때이다. 따라서 $(kf)(D) = k\,f(D)$이다. $f(D)$는 공집합이 아니고 유계이므로, $0 < k$와 $k < 0$의 경우는 [[supremum-and-arithmetic|상한과 덧셈·곱셈]]의 (2)와 (3)을 $A = f(D)$에 쓴 것이다. $k = 0$이면 (K9)에 의해 $D$의 모든 점에서 $0 \cdot f(p) = 0$이고 $D$가 공집합이 아니므로 $(kf)(D) = \{0\}$이다. $0$은 $\{0\}$의 원소이고 상계이자 하계이므로 [[upper-bound-and-supremum]]의 (2)에 의해 $\sup \{0\} = \inf \{0\} = 0$이다.

(iii): $D$의 점 $p$에서 $\inf f(D) \le f(p) \le g(p)$이므로 (1)의 (ii)에 의해 $\inf f(D) \le \inf g(D)$이다. 또 $f(p) \le g(p) \le \sup g(D)$이므로 같은 (ii)에 의해 $\sup f(D) \le \sup g(D)$이다.

**3의 증명.** $s = \sup f(D)$, $t = \inf f(D)$로 둔다.

(i)에서 (iii): $p$, $q$가 $D$의 점이면 (1)의 (i)에 의해 $f(p) \le s$이고 $t \le f(q)$이며, 순서 (3)의 (iii)에 의해 $-f(q) \le -t$이다. 순서 (2)의 (iii)과 (1)의 (v)에 의해 $f(p) - f(q) \le s - t \le r$이다. $p$와 $q$를 바꾸면 $f(q) - f(p) \le r$이고, 순서 (3)의 (iii)과 (K12)의 (iv), (K9)에 의해 $-r \le -(f(q) - f(p)) = f(p) - f(q)$이다. [[absolute-value]]의 (7)에 의해 $|f(p) - f(q)| \le r$이다.

(iii)에서 (ii): [[absolute-value]]의 (6)에 의해 $f(p) - f(q) \le |f(p) - f(q)| \le r$이다.

(ii)에서 (i): $D$의 점 $q$를 하나 정하자. $D$의 모든 점 $p$에서 $f(p) - f(q) \le r$이므로 순서 (2)의 (ii)에 의해 $f(p) \le r + f(q)$이고, (1)의 (ii)에 의해 $s \le r + f(q)$, 곧 순서 (2)의 (ii)에 의해 $s - r \le f(q)$이다. 이것이 $D$의 모든 점 $q$에서 성립하므로 (1)의 (ii)에 의해 $s - r \le t$이고, 순서 (2)의 (ii)에 의해 $s - t \le r$이다.

"특히": $D$의 점 $p$에서 (1)의 (i)과 순서 (1)의 (v)에 의해 $t \le s$이고, 순서 (3)의 (i)에 의해 $0 \le s - t$이다.

**4의 증명.** 첫 문장은 (1)의 (i)을 $D = R_\alpha$에 쓴 것이다. $m \le f(p) \le M$이 $R$의 모든 점에서 성립하면 $R_\alpha$의 모든 점에서도 성립하므로, (1)의 (ii)에 의해 $m \le m_\alpha$이고 $M_\alpha \le M$이며, $R_\alpha$의 점 $p$에서 $m_\alpha \le f(p) \le M_\alpha$이므로 순서 (1)의 (v)에 의해 $m_\alpha \le M_\alpha$이다. $0 < \operatorname{vol}(R_\alpha)$이므로 순서 (4)의 (iii)에 의해
$$
\begin{aligned}
m \operatorname{vol}(R_\alpha) &\le m_\alpha \operatorname{vol}(R_\alpha) \\
&\le M_\alpha \operatorname{vol}(R_\alpha) \\
&\le M \operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다. 합 (4)의 (ii)에 의해 이 부등식을 $\Lambda(\mathbf{P})$ 위에서 더해도 성립한다. 합 (4)의 (i)과 상자 분할 (4)에 의해 $\sum_{\alpha} m \operatorname{vol}(R_\alpha) = m \sum_{\alpha} \operatorname{vol}(R_\alpha) = m \operatorname{vol}(R)$이고, $M$ 쪽도 같다. "특히"는 (1)의 (i)을 $D = R$에 쓴 것이다.

**5의 증명.** 합 (4)의 (i)에 의해 $U(\mathbf{P}, f) - L(\mathbf{P}, f) = \sum_{\alpha} \bigl(M_\alpha \operatorname{vol}(R_\alpha) - m_\alpha \operatorname{vol}(R_\alpha)\bigr)$이고, (K12)의 (i)과 (K9)에 의해 각 항은 $(M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha)$이다. (4)와 순서 (3)의 (i)에 의해 $0 \le M_\alpha - m_\alpha$이고 $0 < \operatorname{vol}(R_\alpha)$이므로 순서 (4)의 (iv)에 의해 각 항은 $0$ 이상이다. 합 (4)의 (ii)에 의해 합도 $0$ 이상이다.

**6의 증명.** $f$가 값이 $k$인 상수함수이면 $R_\alpha$가 공집합이 아니므로 $f(R_\alpha) = \{k\}$이고, [[upper-bound-and-supremum]]의 (2)에 의해 $m_\alpha = M_\alpha = k$이다. 합 (4)의 (i)과 상자 분할 (4)에 의해 $L(\mathbf{P}, f) = \sum_{\alpha} k \operatorname{vol}(R_\alpha) = k \operatorname{vol}(R)$이고, $U$도 같다. 가장 간단한 분할이면 상자 분할 (6)에 의해 $\Lambda(\mathbf{P})$의 원소는 하나 $\alpha_0$뿐이고 $R_{\alpha_0} = R$이므로, 합 (1)의 (iii)에 의해 $L(\mathbf{P}, f) = m_{\alpha_0} \operatorname{vol}(R) = \inf f(R) \cdot \operatorname{vol}(R)$이고 $U$도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[반평면의 지시함수와 2등분 균등 분할]
$\mathbb{R}^2$에서 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자 $R$ 위의 함수 $f$를 $x_1 \le x_2$이면 $f(x) = 1$, 아니면 $f(x) = 0$으로 정합시다. $f(R) \subseteq \{0, 1\}$이므로 $f$는 유계입니다. $2$등분 균등 분할의 작은 상자는 넷이고 부피는 모두 $\tfrac{1}{4}$입니다. $\alpha$를 $(\alpha(1), \alpha(2))$로 적으면 다음과 같습니다.

- $(1, 2)$: 작은 상자의 점은 $x_1 \le \tfrac{1}{2} \le x_2$이므로 모두 값이 $1$이고 $m_\alpha = M_\alpha = 1$입니다.
- $(1, 1)$과 $(2, 2)$: 대각선 위의 점(값 $1$)과 대각선 아래의 점(값 $0$)을 모두 품으므로 $m_\alpha = 0$, $M_\alpha = 1$입니다.
- $(2, 1)$: 점은 $x_2 \le \tfrac{1}{2} \le x_1$이고, $x_1 \le x_2$인 점은 $(\tfrac{1}{2}, \tfrac{1}{2})$ 하나뿐입니다. 그래서 $m_\alpha = 0$이지만 $M_\alpha = 1$입니다.

따라서 $L(\mathbf{P}, f) = \tfrac{1}{4}$이고 $U(\mathbf{P}, f) = 1$이며, (5)대로 $U - L = 3 \cdot \tfrac{1}{4}$입니다. $(2, 1)$번째 작은 상자는 경계의 점 하나 때문에 천장이 $1$이 되었습니다.
:::

:::example[세 좌표의 일차식]
$\mathbb{R}^3$에서 $(0, 0, 0)$과 $(1, 1, 1)$이 정하는 닫힌 상자 $R$ 위의 $f(x) = x_1 + 2x_2 - x_3$을 가장 간단한 분할로 봅시다. $R$의 점에서 $0 \le x_k \le 1$이므로 $-1 \le f(x) \le 3$이고, $f(0, 0, 1) = -1$, $f(1, 1, 0) = 3$입니다. $-1$과 $3$은 값의 집합 $f(R)$의 최솟값과 최댓값이므로 [[upper-bound-and-supremum]]의 (2)에 의해 $\inf f(R) = -1$, $\sup f(R) = 3$이고, (6)에 의해 $L(\mathbf{P}, f) = -1$, $U(\mathbf{P}, f) = 3$입니다. 좌표마다 커지거나 작아지는 일차식이어서 하한과 상한이 꼭짓점에서의 값입니다.
:::

:::counterexample[유계가 아닌 함수]
$(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자 위에서 $x_1 > 0$이면 $f(x) = 1/x_1$, $x_1 = 0$이면 $f(x) = 0$으로 정하면 $f$는 유계가 아닙니다. 실수 $B$가 주어지면 $s = 1/(|B| + 1)$은 $0 < s \le 1$이고, 점 $(s, 0)$에서 $f = |B| + 1 > B$이기 때문입니다. 어떤 분할에서든 $\alpha(1) = 1$인 작은 상자 $R_\alpha$는 $0 < s \le t_{1,1}$인 모든 $s$에 대하여 점 $(s, 0)$을 품습니다. 실수 $B$가 주어지면 $s = \min\{t_{1,1}, 1/(|B| + 1)\}$에서 $f(s, 0) = 1/s \ge |B| + 1 > B$이므로 $f(R_\alpha)$는 위로 유계가 아니고 $M_\alpha$가 없습니다. 유계가 아닌 함수에는 다르부 합이 정의되지 않습니다.
:::

## 확인 질문

:::check[첫째 예시의 함수에서 $4$등분 균등 분할의 $U(\mathbf{P}, f) - L(\mathbf{P}, f)$는 얼마인가?]
$\tfrac{7}{16}$입니다. 작은 상자는 $16$개이고 부피는 모두 $\tfrac{1}{16}$입니다. $(i, j)$번째 작은 상자는 첫째 좌표가 $\tfrac{i - 1}{4}$와 $\tfrac{i}{4}$ 사이, 둘째 좌표가 $\tfrac{j - 1}{4}$와 $\tfrac{j}{4}$ 사이입니다. 값 $1$인 점($x_1 \le x_2$)을 품는 것은 정확히 $\tfrac{i - 1}{4} \le \tfrac{j}{4}$일 때, 값 $0$인 점을 품는 것은 정확히 $\tfrac{j - 1}{4} < \tfrac{i}{4}$일 때이므로, 둘을 다 품는 것은 $j \le i \le j + 1$인 쌍입니다. $i = j$인 것이 $4$개, $i = j + 1$인 것이 $3$개이고, 그 작은 상자에서 $M_\alpha - m_\alpha = 1$, 나머지에서 $0$이므로 (5)에 의해 $U - L = 7 \cdot \tfrac{1}{16}$입니다.
:::

:::check[부피가 $6$인 비퇴화 닫힌 상자의 모든 점에서 $-2 \le f(x) \le 5$인 함수의 다르부 합은 어느 범위에 있는가?]
(4)에 의해 모든 분할 $\mathbf{P}$에서 $-12 \le L(\mathbf{P}, f) \le U(\mathbf{P}, f) \le 30$입니다. $m = -2$, $M = 5$에 부피 $6$을 곱한 것입니다.
:::
