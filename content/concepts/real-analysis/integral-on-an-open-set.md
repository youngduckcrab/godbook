---
title: 열린집합 위의 적분
title_en: Integral on an Open Set
aliases: [상자마다 적분가능, 절대적분가능, 정해진 소진열, 소진열, 열린집합에서 뺄 수 있는 집합, 다변수 이상적분, integral on an open set, integrable on every box, absolutely integrable, exhaustion]
kind: definition
field: real-analysis
msc: ["26B15", "26A42"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위의 0 이상인 함수의 적분을, U 에 포함되는 콤팩트 조르당 가측 집합 위의 리만 적분의 상한으로 정한다. 값은 [0, ∞] 의 원소이고, 부호가 있는 함수는 절댓값의 적분이 유한할 때 양의 부분과 음의 부분의 적분의 차로 정한다. 격자의 작은 상자로 만든 정해진 소진열 위의 적분의 극한과 같고, 선형성과 비교, 부피가 0 인 닫힌 부분을 빼도 값이 같다는 것, 적분이 0 이면 연속점에서 값이 0 이라는 것, 1차원에서 이상적분과 일치한다는 것을 증명한다."
requires: [closed-box-in-rn, partition-of-a-box, inner-and-outer-approximation-by-boxes, riemann-integral-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, set-of-content-zero, null-set-in-rn, euclidean-metric-on-rn, compact-space, extended-nonnegative-reals, absolute-value-and-product-on-a-box, rn-identifications-and-concatenation, improper-integral, improper-integral-on-open-interval, absolute-convergence-of-improper-integrals, linearity-and-monotonicity-on-a-box, jordan-measurable-set-operations, properties-of-integral-over-jordan-sets, riemann-lebesgue-criterion-in-rn, consequences-of-the-lebesgue-criterion-in-rn, heine-borel-in-rn, continuity-in-metric-spaces, archimedean-property, darboux-sums-and-mesh-on-a-box, continuous-functions-on-a-box-are-integrable, continuous-on-closed-interval-is-bounded, limit-of-sum-and-product, limit-of-sequence, boundary, continuous-except-on-content-zero-is-integrable, boundary-closure-and-cluster-points, open-set-in-metric-space, null-sets-and-content-zero, derivative-in-one-variable-and-total-derivative, riemann-integral-on-a-box-in-low-dimensions, improper-integral-of-nonnegative-function]
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.5.2 소절 Integration over Jordan measurable sets, Definition 10.5.4 (p.124–125), Proposition 10.5.5, 10.5.6, 10.5.7 (p.125); 10.4.2 소절, Theorem 10.4.3 과 그 증명 (p.118–120); 10.5절의 Exercise 10.5.5, 10.5.6 (p.127); 10.7.1 소절 Exercises, Exercise 10.7.2 (p.137), Exercise 10.7.6 과 그 힌트 (p.138); 10.1.5 소절 Integration of functions with compact support (p.99–100); 10.1절의 Exercise 10.1.5, 10.1.9 (p.101), Exercise 10.1.12 (p.102)"
    checked: original
    note: "Lebl 의 Definition 10.5.4 는 유계인 조르당 가측 집합 위의 유계함수의 적분이고, 이 항목은 그 적분의 상한으로 열린집합 위의 적분을 정한다. 이 정의와 (1)–(9)의 증명은 이 사이트가 앞 강의들의 항목으로 세운 것이고, 출처에서 빌린 것은 다음 생각들이다. Exercise 10.7.6(p.138)은 유계인 열린 조르당 가측 집합 S 위의 변수 바꾸기를 묻고, 힌트로 'Write S as an increasing union of compact Jordan measurable sets' 라 하고 정리를 그 집합들에 쓴 뒤 극한을 잡으라고 한다. (1)의 정해진 소진열은 이 증가하는 합집합을 U 만으로 정해지게 적은 것이다. Exercise 10.7.2(p.137)는 열린집합 U 의 콤팩트 조르당 가측 부분집합을 U 에 포함되고 내부가 서로소인 유한 개의 닫힌 직사각형으로 덮으라고 하며, (1)의 (ii)와 (2)의 (i)이 그것을 쓴다. Exercise 10.5.6(p.127)은 열린집합에 포함되는 콤팩트 집합을 내부에 품고 그 열린집합에 포함되는 콤팩트 조르당 가측 집합을 찾는 문제이고, (1)의 (ii)와 같은 종류의 사실이다. (2)의 (iii), (v)는 리만 적분가능을 불연속점의 집합이 measure zero 인 것으로 가리는 Theorem 10.4.3(p.118)을 상자마다 쓴 것이다. (4)는 Proposition 10.5.6(p.125)의 선형성과 비교를, (5)의 (iii)은 Proposition 10.5.7(p.125)의 서로소인 두 집합 위의 가법성을 상한으로 옮긴 것이고, (6)의 (iv)는 Proposition 10.5.6 의 (ii), (v)의 'almost everywhere' 를 영집합으로 풀어 쓴 것이다. 10.1.5 소절(p.99–100)은 받침이 콤팩트이고 받침을 품는 직사각형 위에서 적분가능한 함수 f : ℝⁿ → ℝ 의 적분을 ∫_{ℝⁿ} f 로 쓴다. (5)의 (ii)에 의해 그런 f 에서는 이 항목의 뜻의 적분도 같은 값이다. Exercise 10.1.9(p.101)는 그 적분이 직사각형을 고르는 방법에 따르지 않는다는 것이다. Exercise 10.1.12(p.102)는 증가하는 닫힌 직사각형의 열에서 적분의 극한을 다루고, (3)과 같은 발상이다. Exercise 10.5.5(p.127)는 조르당 가측 집합에서 닫힌 영집합을 빼도 조르당 가측이지만 닫혀 있지 않은 영집합을 빼면 그렇지 않을 수 있다는 것으로, (6)과 반례 '닫혀 있지 않은 영집합'에 닿는다. Exercise 10.1.5(p.101)는 원점에서만 1 인 함수의 적분을 묻고, 첫 확인 질문과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, $m$등분 균등 분할, 첨수 열의 집합 $\Lambda(\mathbf{P})$, 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이며, $\Lambda^-(\mathbf{P}, S) = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq S\}$는 [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 것이다. 상자 위의 리만 적분과 "$R$에서 리만 적분가능"은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이고, 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 조르당 가측 집합 $K$ 위의 리만 적분가능과 $\int_K f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, $\mathbb{R}^n$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 콤팩트 부분집합은 [[compact-space]]의 것이다. $[0, \infty]$와 그 순서, 덧셈, 곱셈($0 \cdot \infty = 0$), 상한, 단조증가열의 극한은 [[extended-nonnegative-reals]]의 것이다. 함수의 합, 곱, $|f|$, $\max(f, g)$, $\min(f, g)$, $f^+ = \max(f, 0)$, $f^- = \max(-f, 0)$는 점마다 정한 함수이고([[absolute-value-and-product-on-a-box|상자 위의 절댓값과 곱]]), $0 \le f$, $f \le g$는 모든 점에서의 부등식이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 공집합이어도 된다. $U$에 포함되는 $\mathbb{R}^n$의 콤팩트 조르당 가측 집합 전체의 집합족을 $\mathcal{K}(U)$로 쓴다. $\emptyset \in \mathcal{K}(U)$이고, $U$에 포함되는 닫힌 상자는 $\mathcal{K}(U)$의 원소이다.

**상자마다 적분가능.** 함수 $f : U \to \mathbb{R}$가 ($U$에서) **상자마다 적분가능**(integrable on every box)한 것은 정확히 $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $f$가 리만 적분가능할 때이다. $U$ 전체에서 유계일 필요는 없다.

**정해진 소진열.** 자연수 $m$에 대하여 $Q_m$을 모든 자리의 값이 $-m$인 점과 $m$인 점이 정하는 닫힌 상자, $\mathbf{P}_m$을 $Q_m$의 $m2^{m+1}$등분 균등 분할이라 하자. 그 작은 상자의 모든 변의 길이는 $(1/2)^m$이다.
$$
\begin{gathered}
E_m(U) = \bigcup_{\alpha \in \Lambda_m} R_\alpha, \\
\Lambda_m = \Lambda^-(\mathbf{P}_m, U)
\end{gathered}
$$
곧 $\mathbf{P}_m$의 작은 상자 가운데 $U$에 포함되는 것 전체의 합집합을 $E_m(U)$로 쓰고, $(E_m(U))$를 $U$의 **정해진 소진열**(standard exhaustion)이라 한다. 이것은 $U$만으로 정해지고, 처음 몇 항은 공집합일 수 있다. $\mathcal{K}(U)$의 원소의 열 $(K_m)$이 모든 $m$에서 $K_m \subseteq K_{m+1}$이고, 모든 자연수 $l$에 대하여 $E_l(U) \subseteq K_m$인 $m$이 있으면 $(K_m)$을 $U$의 **소진열**(exhaustion)이라 한다.

**$0$ 이상인 함수의 적분.** $f : U \to \mathbb{R}$가 상자마다 적분가능하고 $0 \le f$이면, 아래 (2)의 (i)에 의해 모든 $K \in \mathcal{K}(U)$에서 $\int_K f$가 $0$ 이상인 실수로 정해진다.
$$
\begin{aligned}
&\int_U f \\
&\quad = \sup\Bigl\{\int_K f : K \in \mathcal{K}(U)\Bigr\}
\end{aligned}
$$
로 두고 $f$의 **$U$ 위의 적분**이라 한다. 상한은 $[0, \infty]$에서 잡으므로 이 값은 $0$ 이상인 실수이거나 $\infty$이다.

**절대적분가능한 함수의 적분.** 함수 $f : U \to \mathbb{R}$가 ($U$에서) **절대적분가능**(absolutely integrable)한 것은 정확히 $f$가 상자마다 적분가능하고 $\int_U |f| < \infty$일 때이다. 이때 (3)의 (ii)에 의해 $\int_U f^+$와 $\int_U f^-$는 실수이고
$$
\int_U f = \int_U f^+ - \int_U f^-
$$
로 둔다. $0 \le f$이면 $f^+ = f$이고 $f^- = 0$이므로 앞의 정의와 같다. $0 \le f$도 아니고 절대적분가능하지도 않은 $f$에는 $\int_U f$를 정하지 않는다. $\int_U f(x)\,dx$로도 쓴다.

이 적분은 리만 적분의 상한으로 정한 것이고, 측도에 관한 적분이나 르베그 적분이 아니다. 열린집합 $U$가 조르당 가측이면 $\int_U f$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 기호이기도 한데, 그 뜻의 적분이 있으면 (8)에 의해 두 값이 같다.

**실수의 열린집합.** $J$가 $\mathbb{R}$의 열린집합이고 $f : J \to \mathbb{R}$이면, $J$ 위의 "상자마다 적분가능", "절대적분가능", $\int_J f$는 $\mathbb{R}^1$의 열린집합 $\{te_1 : t \in J\}$ 위에서 $te_1$에서의 값이 $f(t)$인 함수의 것으로 읽는다($te_1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)의 것).

다음이 성립한다. $f, g, h : U \to \mathbb{R}$이고 $k$는 실수이다.

1. (정해진 소진열)
   - (i) 모든 $m$에서 $E_m(U) \in \mathcal{K}(U)$이고 $E_m(U) \subseteq E_{m+1}(U)$이다.
   - (ii) $K \subseteq U$가 콤팩트이면 자연수 $M$이 있어 $M \le m$인 모든 $m$에서 $K \subseteq E_m(U)$이다. 따라서 $U$는 모든 $E_m(U)$의 합집합이고, $(E_m(U))$는 $U$의 소진열이며, $U$의 모든 소진열 $(K_m)$에서도 $K \subseteq K_m$인 $m$이 있다.
2. (상자마다 적분가능한 함수)
   - (i) $f$가 상자마다 적분가능한 것은 정확히 모든 $K \in \mathcal{K}(U)$ 위에서 $f$가 리만 적분가능할 때이다. 그때 $f$는 $U$에 포함되는 모든 콤팩트 집합 위에서 유계이다.
   - (ii) $f$가 연속이면 상자마다 적분가능하다.
   - (iii) (한 점의 둘레에서만 보기) $U$의 모든 점 $p$에 대하여, $p \in \operatorname{Int} B$이고 $B \subseteq U$이며 $f$가 $B$에서 리만 적분가능한 비퇴화 닫힌 상자 $B$가 있으면, $f$는 상자마다 적분가능하다.
   - (iv) $f$와 $g$가 상자마다 적분가능하면 $kf$, $f + g$, $f - g$, $fg$, $|f|$, $\max(f, g)$, $\min(f, g)$, $f^+$, $f^-$도 그렇다. $V \subseteq U$가 열린집합이면 $f|_V$는 $V$에서 상자마다 적분가능하다.
   - (v) (연속함수와의 합성) $D \subseteq \mathbb{R}$이고 $f(U) \subseteq D$이며 $\theta : D \to \mathbb{R}$가 연속이고 $f$가 상자마다 적분가능하다고 하자. $U$에 포함되는 모든 비퇴화 닫힌 상자에서 $\theta \circ f$가 유계이면 $\theta \circ f$는 상자마다 적분가능하다. $D = \mathbb{R}$이면 이 유계 조건은 저절로 성립한다.
3. (소진열과 극한) $(K_m)$이 $U$의 소진열이고 $f$가 상자마다 적분가능하다고 하자.
   - (i) $0 \le f$이면 $m$번째 항이 $\int_{K_m} f$인 수열은 단조증가이고, $[0, \infty]$에서 그 극한은 $\int_U f$이다.
   - (ii) $f$가 절대적분가능하면 $\int_U f^+$, $\int_U f^-$는 실수이고 $\int_U |f| = \int_U f^+ + \int_U f^-$이며, $m$번째 항이 $\int_{K_m} f$인 수열은 $\int_U f$로 수렴한다. 모든 $K \in \mathcal{K}(U)$에서
     $$
     \begin{aligned}
     &\Bigl|\int_U f - \int_K f\Bigr| \\
     &\quad \le \int_U |f| - \int_K |f|
     \end{aligned}
     $$
     이다.
4. (선형성과 비교) $f$, $g$, $h$가 상자마다 적분가능하다고 하자.
   - (i) $0 \le f$, $0 \le g$, $0 \le k$이면 $[0, \infty]$에서 $\int_U (f + g) = \int_U f + \int_U g$이고 $\int_U kf = k \int_U f$이다. $0 \le f \le g$이면 $\int_U f \le \int_U g$이다.
   - (ii) $f$, $g$가 절대적분가능하면 $kf$, $f + g$, $f - g$, $\max(f, g)$, $\min(f, g)$도 그렇고 $\int_U kf = k\int_U f$, $\int_U (f + g) = \int_U f + \int_U g$, $\int_U (f - g) = \int_U f - \int_U g$이다. $f \le g$이면 $\int_U f \le \int_U g$이고, $\bigl|\int_U f\bigr| \le \int_U |f|$이다.
   - (iii) (비교) $|h| \le g$이고 $\int_U g < \infty$이면 $h$는 절대적분가능하고 $\bigl|\int_U h\bigr| \le \int_U g$이다. 특히 $f$가 절대적분가능하고 실수 $\beta$가 $|h| \le \beta$를 만족하면 $hf$는 절대적분가능하고 $\bigl|\int_U hf\bigr| \le \beta \int_U |f|$이다.
5. (열린 부분집합, 콤팩트 부분집합, 나누기) $f$가 상자마다 적분가능하다고 하자.
   - (i) $V \subseteq U$가 열린집합이고 $0 \le f$이면 $\int_V f \le \int_U f$이다. $f$가 $U$에서 절대적분가능하면 $V$에서도 그렇다.
   - (ii) $K \in \mathcal{K}(U)$이면, $x$에서의 값이 $\chi_K(x)f(x)$인 함수 $\chi_K f$는 절대적분가능하고 $\int_U \chi_K f = \int_K f$이다($\chi_K$는 $K$의 지시함수).
   - (iii) $V_1$, $V_2$가 서로소인 열린집합이고 $U = V_1 \cup V_2$이면, $0 \le f$일 때 $[0, \infty]$에서 $\int_U f = \int_{V_1} f + \int_{V_2} f$이다. $f$가 $U$에서 절대적분가능한 것은 정확히 $V_1$과 $V_2$에서 모두 절대적분가능할 때이고, 그때도 같은 식이 성립한다.
6. (빼도 되는 부분) $N \subseteq U$에 대하여, $U - N$이 $\mathbb{R}^n$의 열린집합이고 $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $N \cap R$의 부피가 $0$일 때 $N$을 **$U$에서 뺄 수 있는 집합**(negligible relatively closed subset)이라 하자. $N$ 자신은 유계가 아니어도 되고 $\mathbb{R}^n$에서 닫혀 있지 않아도 된다.
   - (i) $U$의 유한 부분집합과, $c \in \mathbb{R}$, $j \in \{1, \dots, n\}$에 대한 $\{x \in U : x_j = c\}$는 $U$에서 뺄 수 있는 집합이다. $N_1$, $N_2$가 $U$에서 뺄 수 있는 집합이면 $N_1 \cup N_2$도 그렇다. $N$이 $U$에서 뺄 수 있는 집합이고 $V \subseteq U$가 열린집합이면 $N \cap V$는 $V$에서 뺄 수 있는 집합이다.
   - (ii) $N$이 $U$에서 뺄 수 있는 집합이고 $f$가 $U$에서 상자마다 적분가능하면, $f$는 $U - N$에서도 상자마다 적분가능하다. $0 \le f$이면 $[0, \infty]$에서 $\int_{U - N} f = \int_U f$이다. $f$가 $U$에서 절대적분가능한 것은 정확히 $U - N$에서 절대적분가능할 때이고, 그때도 같은 식이 성립한다.
   - (iii) $N$이 $U$에서 뺄 수 있는 집합이라 하자. $f$가 $U$에서 상자마다 적분가능한 것은 정확히 $f|_{U - N}$이 $U - N$에서 상자마다 적분가능하고 $f$가 $U$에 포함되는 모든 비퇴화 닫힌 상자에서 유계일 때이다.
   - (iv) (영집합 밖의 비교) $E \subseteq U$이고, $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $E \cap R$이 $\mathbb{R}^n$의 영집합이라 하자. $f$, $g$가 상자마다 적분가능하고 $U - E$의 모든 점 $x$에서 $f(x) \le g(x)$이면, 모든 $K \in \mathcal{K}(U)$에서 $\int_K f \le \int_K g$이고, 둘 다 $0$ 이상이거나 둘 다 절대적분가능하면 $\int_U f \le \int_U g$이다. $U - E$의 모든 점 $x$에서 $f(x) = g(x)$이면, $f$가 절대적분가능한 것은 정확히 $g$가 절대적분가능할 때이고 위의 두 부등식은 등식이다.
7. (연속점에서의 값) $f$, $g$가 상자마다 적분가능하다고 하자.
   - (i) $0 \le f$이고 $\int_U f = 0$이면, $f$가 연속인 $U$의 모든 점 $x$에서 $f(x) = 0$이다.
   - (ii) $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $\int_R f \le \int_R g$이면, $f - g$가 연속인 $U$의 모든 점 $x$에서 $f(x) \le g(x)$이고, $E = \{x \in U : g(x) < f(x)\}$는 (iv)의 조건, 곧 $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $E \cap R$이 영집합이라는 조건을 만족한다. 따라서 모든 $K \in \mathcal{K}(U)$에서 $\int_K f \le \int_K g$이다.
8. (조르당 가측인 열린집합) $U$가 조르당 가측이라 하자.
   - (i) $f$가 $U$ 위에서 리만 적분가능하면 $f$는 $U$에서 상자마다 적분가능하고 절대적분가능하며, 이 항목의 $\int_U f$는 $U$ 위의 리만 적분과 같다.
   - (ii) $f$가 유계이고 상자마다 적분가능하면 $f$는 $U$ 위에서 리만 적분가능하다.
9. ($n = 1$: 이상적분) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고 $f : J \to \mathbb{R}$라 하자. 국소 적분가능과 이상적분은 [[improper-integral|이상적분]]과 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이고, 절대수렴은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴]]의 것이다.
   - (i) $f$가 $J$에서 상자마다 적분가능한 것은 정확히 $f$가 $J$에서 국소 적분가능할 때이다. 아래에서 $f$는 그렇다.
   - (ii) $0 \le f$이면, $\int_J f < \infty$인 것은 정확히 $f$의 이상적분이 수렴할 때이고 그때 두 값은 같다.
   - (iii) $f$가 $J$에서 절대적분가능한 것은 정확히 $f$의 이상적분이 절대수렴할 때이고, 그때 $\int_J f$는 이상적분의 값과 같다.
:::

:::english
Throughout, $n$ is a natural number, boxes are closed boxes in $\mathbb{R}^n$, and $U$ is an open subset of $\mathbb{R}^n$, possibly empty. $\mathcal{K}(U)$ is the family of all compact Jordan measurable subsets of $\mathbb{R}^n$ contained in $U$. The order, addition, multiplication (with $0 \cdot \infty = 0$), suprema and limits of increasing sequences in $[0, \infty]$ are as in the corresponding entry. Sums, products, $|f|$, $\max$, $\min$, $f^+$, $f^-$ and inequalities of functions are pointwise.

**Integrable on every box.** $f : U \to \mathbb{R}$ is **integrable on every box** (of $U$) exactly when $f$ is Riemann integrable on every nondegenerate closed box $R \subseteq U$. It need not be bounded on $U$.

**Standard exhaustion.** For a natural number $m$ let $Q_m$ be the closed box determined by the points all of whose entries are $-m$ and $m$, and let $\mathbf{P}_m$ be the uniform partition of $Q_m$ into $m2^{m+1}$ parts along each axis; every side of its subboxes has length $(1/2)^m$. Put
$$
\begin{gathered}
E_m(U) = \bigcup_{\alpha \in \Lambda_m} R_\alpha, \\
\Lambda_m = \Lambda^-(\mathbf{P}_m, U),
\end{gathered}
$$
the union of all subboxes of $\mathbf{P}_m$ contained in $U$. The sequence $(E_m(U))$ is the **standard exhaustion** of $U$. It is determined by $U$ alone, and its first few terms may be empty. A sequence $(K_m)$ in $\mathcal{K}(U)$ with $K_m \subseteq K_{m+1}$ for all $m$ such that for every $l$ there is an $m$ with $E_l(U) \subseteq K_m$ is an **exhaustion** of $U$.

**Integral of a nonnegative function.** If $f$ is integrable on every box and $0 \le f$, then by (2)(i) $\int_K f$ is a nonnegative real number for every $K \in \mathcal{K}(U)$, and we put
$$
\begin{aligned}
&\int_U f \\
&\quad = \sup\Bigl\{\int_K f : K \in \mathcal{K}(U)\Bigr\}
\end{aligned}
$$
with the supremum taken in $[0, \infty]$.

**Integral of an absolutely integrable function.** $f$ is **absolutely integrable** (on $U$) exactly when $f$ is integrable on every box and $\int_U |f| < \infty$. Then $\int_U f^+$ and $\int_U f^-$ are real by (3)(ii), and
$$
\int_U f = \int_U f^+ - \int_U f^-.
$$
For $0 \le f$ this agrees with the previous definition. If $f$ is neither nonnegative nor absolutely integrable, $\int_U f$ is not defined.

This integral is a supremum of Riemann integrals, not an integral with respect to a measure. If $U$ is Jordan measurable, the symbol also denotes the integral over a Jordan measurable set; when that integral exists the two agree by (8).

**Open subsets of the real line.** For an open $J \subseteq \mathbb{R}$ and $f : J \to \mathbb{R}$, these notions on $J$ mean those for the function on $\{te_1 : t \in J\} \subseteq \mathbb{R}^1$ whose value at $te_1$ is $f(t)$.

The following hold, where $f, g, h : U \to \mathbb{R}$ and $k$ is a real number.

1. (Standard exhaustion)
   - (i) $E_m(U) \in \mathcal{K}(U)$ and $E_m(U) \subseteq E_{m+1}(U)$ for every $m$.
   - (ii) If $K \subseteq U$ is compact, there is an $M$ with $K \subseteq E_m(U)$ for all $m \ge M$. Hence $U$ is the union of all $E_m(U)$, $(E_m(U))$ is an exhaustion of $U$, and for every exhaustion $(K_m)$ of $U$ there is an $m$ with $K \subseteq K_m$.
2. (Functions integrable on every box)
   - (i) $f$ is integrable on every box exactly when $f$ is Riemann integrable on every $K \in \mathcal{K}(U)$. Then $f$ is bounded on every compact set contained in $U$.
   - (ii) A continuous $f$ is integrable on every box.
   - (iii) (Local criterion) If for every point $p$ of $U$ there is a nondegenerate closed box $B \subseteq U$ with $p \in \operatorname{Int} B$ on which $f$ is Riemann integrable, then $f$ is integrable on every box.
   - (iv) If $f$ and $g$ are integrable on every box, so are $kf$, $f + g$, $f - g$, $fg$, $|f|$, $\max(f, g)$, $\min(f, g)$, $f^+$, $f^-$. If $V \subseteq U$ is open, $f|_V$ is integrable on every box of $V$.
   - (v) (Composition with a continuous function) Let $D \subseteq \mathbb{R}$, $f(U) \subseteq D$, let $\theta : D \to \mathbb{R}$ be continuous and $f$ integrable on every box. If $\theta \circ f$ is bounded on every nondegenerate closed box contained in $U$, then $\theta \circ f$ is integrable on every box. For $D = \mathbb{R}$ the boundedness condition holds automatically.
3. (Exhaustions and limits) Let $(K_m)$ be an exhaustion of $U$ and $f$ integrable on every box.
   - (i) If $0 \le f$, the sequence $\int_{K_m} f$ is increasing and its limit in $[0, \infty]$ is $\int_U f$.
   - (ii) If $f$ is absolutely integrable, then $\int_U f^+$, $\int_U f^-$ are real, $\int_U |f| = \int_U f^+ + \int_U f^-$, and the sequence $\int_{K_m} f$ converges to $\int_U f$. For every $K \in \mathcal{K}(U)$,
     $$
     \begin{aligned}
     &\Bigl|\int_U f - \int_K f\Bigr| \\
     &\quad \le \int_U |f| - \int_K |f|.
     \end{aligned}
     $$
4. (Linearity and comparison) Let $f$, $g$, $h$ be integrable on every box.
   - (i) If $0 \le f$, $0 \le g$, $0 \le k$, then $\int_U (f + g) = \int_U f + \int_U g$ and $\int_U kf = k\int_U f$ in $[0, \infty]$. If $0 \le f \le g$, then $\int_U f \le \int_U g$.
   - (ii) If $f$, $g$ are absolutely integrable, so are $kf$, $f + g$, $f - g$, $\max(f, g)$, $\min(f, g)$, and $\int_U kf = k\int_U f$, $\int_U (f + g) = \int_U f + \int_U g$, $\int_U (f - g) = \int_U f - \int_U g$. If $f \le g$, then $\int_U f \le \int_U g$; and $\bigl|\int_U f\bigr| \le \int_U |f|$.
   - (iii) (Comparison) If $|h| \le g$ and $\int_U g < \infty$, then $h$ is absolutely integrable and $\bigl|\int_U h\bigr| \le \int_U g$. In particular, if $f$ is absolutely integrable and a real number $\beta$ satisfies $|h| \le \beta$, then $hf$ is absolutely integrable and $\bigl|\int_U hf\bigr| \le \beta\int_U |f|$.
5. (Open subsets, compact subsets, splitting) Let $f$ be integrable on every box.
   - (i) If $V \subseteq U$ is open and $0 \le f$, then $\int_V f \le \int_U f$. If $f$ is absolutely integrable on $U$, it is so on $V$.
   - (ii) If $K \in \mathcal{K}(U)$, the function $\chi_K f$ with value $\chi_K(x)f(x)$ at $x$ is absolutely integrable and $\int_U \chi_K f = \int_K f$, where $\chi_K$ is the indicator function of $K$.
   - (iii) If $V_1$, $V_2$ are disjoint open sets with $U = V_1 \cup V_2$ and $0 \le f$, then $\int_U f = \int_{V_1} f + \int_{V_2} f$ in $[0, \infty]$. $f$ is absolutely integrable on $U$ exactly when it is so on both $V_1$ and $V_2$, and then the same formula holds.
6. (Removable parts) For $N \subseteq U$, call $N$ a **negligible relatively closed subset** of $U$ when $U - N$ is open in $\mathbb{R}^n$ and $N \cap R$ has content zero for every nondegenerate closed box $R \subseteq U$. $N$ itself need not be bounded, nor closed in $\mathbb{R}^n$.
   - (i) Finite subsets of $U$, and $\{x \in U : x_j = c\}$ for $c \in \mathbb{R}$ and $j \in \{1, \dots, n\}$, are negligible relatively closed subsets of $U$. If $N_1$ and $N_2$ are, so is $N_1 \cup N_2$. If $N$ is and $V \subseteq U$ is open, then $N \cap V$ is a negligible relatively closed subset of $V$.
   - (ii) If $N$ is a negligible relatively closed subset of $U$ and $f$ is integrable on every box of $U$, then $f$ is integrable on every box of $U - N$. If $0 \le f$, then $\int_{U - N} f = \int_U f$ in $[0, \infty]$. $f$ is absolutely integrable on $U$ exactly when it is so on $U - N$, and then the same formula holds.
   - (iii) Let $N$ be a negligible relatively closed subset of $U$. $f$ is integrable on every box of $U$ exactly when $f|_{U - N}$ is integrable on every box of $U - N$ and $f$ is bounded on every nondegenerate closed box contained in $U$.
   - (iv) (Comparison off a null set) Let $E \subseteq U$ be such that $E \cap R$ is a null set in $\mathbb{R}^n$ for every nondegenerate closed box $R \subseteq U$. If $f$, $g$ are integrable on every box and $f(x) \le g(x)$ for all $x \in U - E$, then $\int_K f \le \int_K g$ for all $K \in \mathcal{K}(U)$, and $\int_U f \le \int_U g$ if both are nonnegative or both are absolutely integrable. If $f(x) = g(x)$ for all $x \in U - E$, then $f$ is absolutely integrable exactly when $g$ is, and both inequalities are equalities.
7. (Values at points of continuity) Let $f$, $g$ be integrable on every box.
   - (i) If $0 \le f$ and $\int_U f = 0$, then $f(x) = 0$ at every point $x$ of $U$ at which $f$ is continuous.
   - (ii) If $\int_R f \le \int_R g$ for every nondegenerate closed box $R \subseteq U$, then $f(x) \le g(x)$ at every point $x$ of $U$ at which $f - g$ is continuous, and $E = \{x \in U : g(x) < f(x)\}$ satisfies the condition of (6)(iv): $E \cap R$ is a null set for every nondegenerate closed box $R \subseteq U$. Hence $\int_K f \le \int_K g$ for all $K \in \mathcal{K}(U)$.
8. (Jordan measurable open sets) Let $U$ be Jordan measurable.
   - (i) If $f$ is Riemann integrable on $U$, then $f$ is integrable on every box and absolutely integrable on $U$, and $\int_U f$ in the sense of this entry equals the Riemann integral over $U$.
   - (ii) If $f$ is bounded and integrable on every box, then $f$ is Riemann integrable on $U$.
9. ($n = 1$: improper integrals) Let $J$ be a bounded or unbounded open interval in $\mathbb{R}$ and $f : J \to \mathbb{R}$.
   - (i) $f$ is integrable on every box of $J$ exactly when $f$ is locally integrable on $J$. Assume this below.
   - (ii) If $0 \le f$, then $\int_J f < \infty$ exactly when the improper integral of $f$ converges, and then the two values are equal.
   - (iii) $f$ is absolutely integrable on $J$ exactly when the improper integral of $f$ converges absolutely, and then $\int_J f$ equals the improper integral.
:::

## 직관

해안선이 들쭉날쭉한 섬에 내린 비의 양을 잰다고 합시다. 섬 안에 통째로 들어가는 네모난 통들을 놓고 받은 물을 더하면, 실제 양보다 많지 않은 값이 나옵니다. 통을 더 작게, 더 많이 놓으면 값은 커지면서 섬 전체의 양에 다가갑니다. $\int_U f$는 이렇게 안쪽에서 재는 값의 상한입니다. 리만 적분은 유계인 함수를 유계인 집합에서만 재지만, 이 정의에서는 $U$가 끝없이 넓어도 되고, $f$가 $U$의 가장자리로 가면서 한없이 커져도 됩니다. 어떤 콤팩트 집합도 그 가장자리에는 닿지 않기 때문입니다.

$E_m(U)$는 통을 놓는 방법을 하나로 정해 둔 것입니다. 한 변이 $2^{-m}$인 모눈에서 $U$에 통째로 드는 칸만 모읍니다. $m$이 커지면 모눈은 가늘어지고 살펴보는 범위 $Q_m$은 넓어집니다. 어떤 소진열을 쓰든 극한은 같지만((3)), 하나를 정해 두면 증명마다 소진열을 고를 필요가 없습니다.

부호가 있는 함수에 $\int_U |f| < \infty$를 요구하는 까닭은, 이 조건이 없으면 안쪽에서 재는 순서에 따라 극한이 달라질 수 있기 때문입니다. 1차원의 이상적분은 "끝점 쪽으로 한 방향씩 넓혀 간다"는 순서가 정해져 있어서 조건수렴도 받아들이지만, $\mathbb{R}^n$의 열린집합에는 그런 정해진 순서가 없습니다.

(6)은 계산에서 가장 자주 쓰입니다. $\mathbb{R}^2$에서 한 직선을 빼고 적분해도 값이 같으므로, 변수 바꾸기가 그 직선에서만 말썽을 부리면 직선을 빼고 바꾸면 됩니다.

## 증명

:::idea
(1)은 가는 모눈의 칸이 굵은 모눈의 칸 하나에 통째로 든다는 것과, 콤팩트 집합과 $U$의 바깥 사이에 틈이 있다는 것입니다. 나머지는 거의 모두 "$U$ 안의 콤팩트 조르당 가측 집합에서 이미 아는 사실을 쓰고 상한을 잡는다"입니다. 힘이 드는 곳은 둘입니다. (6)의 (ii)에서는 콤팩트 집합 $K$에서 $N$을 품는 얇은 열린집합을 떼어 내도 적분이 조금만 줄어든다는 것을 보입니다. (2)의 (iii)에서는 콤팩트 집합을 덮는 유한 개의 상자를 잡고 불연속점의 집합으로 리만–르베그 판정을 씁니다.
:::

:::hint
(6)의 (ii): $K \cap N$은 콤팩트이고 부피가 $0$입니다. $|f| \le \beta$이면, 부피의 합이 $\varepsilon/\beta$보다 작은 유한 개의 열린 상자로 $K \cap N$을 덮고 $K$에서 그 상자들을 빼 보세요. 남은 집합은 $\mathcal{K}(U - N)$의 원소입니다.
:::

:::hint
(3)의 (ii): $f$를 $f^+ - f^-$로 쓰고, 두 부분 각각에서 $\int_U - \int_K$가 $0$ 이상이라는 것을 쓰세요.
:::

:::proof
"상자 ($n$)", "분할 ($n$)", "적분 ($n$)", "선형 ($n$)", "절댓값 ($n$)", "부피 0 ($n$)", "조르당 ($n$)", "연산 ($n$)", "집합적분 ($n$)", "성질 ($n$)", "어림 ($n$)", "영집합 ($n$)", "판정 ($n$)", "따름 ($n$)", "하이네–보렐 ($n$)", "콤팩트 ($n$)", "확장 ($n$)"은 차례로 [[closed-box-in-rn]], [[partition-of-a-box]], [[riemann-integral-on-a-box]], [[linearity-and-monotonicity-on-a-box]], [[absolute-value-and-product-on-a-box]], [[set-of-content-zero]], [[jordan-measurable-set]], [[jordan-measurable-set-operations]], [[integral-over-a-jordan-measurable-set]], [[properties-of-integral-over-jordan-sets]], [[inner-and-outer-approximation-by-boxes]], [[null-set-in-rn]], [[riemann-lebesgue-criterion-in-rn]], [[consequences-of-the-lebesgue-criterion-in-rn]], [[heine-borel-in-rn]], [[compact-space]], [[extended-nonnegative-reals]]의 번호이다. 두 거리공간 사이의 함수가 한 점에서 연속이라는 것은 [[continuity-in-metric-spaces]]의 (1)의 (c)로 읽는다. $E_m(U)$를 $E_m$으로 줄여 쓴다. $\emptyset$은 콤팩트이고(콤팩트 (8)) 조르당 가측이며(조르당 (3)), 닫힌 상자는 콤팩트이고(상자 (3)) 조르당 가측이므로(조르당 (4)), $\emptyset$과 $U$에 포함되는 닫힌 상자는 $\mathcal{K}(U)$의 원소이다. $K, L \in \mathcal{K}(U)$이면 콤팩트 (6)과 연산 (2)에 의해 $K \cup L \in \mathcal{K}(U)$이다.

(점을 품는 작은 상자) $p \in U$이면 $B(p, r) \subseteq U$인 $r > 0$이 있다. 모든 $j$에서 $|x_j - p_j| \le r/(2n)$인 $x$ 전체의 집합은 비퇴화 닫힌 상자이고, [[euclidean-metric-on-rn]]의 (3)에 의해 그 점은 $\lVert x - p \rVert \le r/2 < r$을 만족하므로 $U$에 포함되며, 상자 (5)에 의해 $p$는 그 내부의 점이다. $r$을 줄이면 이 상자를 $p$의 주어진 근방 안에 잡을 수 있다.

**1의 증명.** (i): 어림 (1)에 의해 $E_m$은 조르당 가측이고, 콤팩트 (6)에 의해 유한 개의 닫힌 상자의 합집합으로서 콤팩트이다. $E_m \subseteq U$는 정의에서 나온다. $x \in E_m$이라 하고, $x \in R_\alpha \subseteq U$인 $\mathbf{P}_m$의 작은 상자 $R_\alpha$를 잡자. $\mathbf{P}_m$의 각 축의 점은 $-m + i(1/2)^m$($0 \le i \le m2^{m+1}$)이므로, $j$마다 정수 $u_j$가 있어 $R_\alpha$의 $j$번째 좌표의 범위는 $u_j(1/2)^m$ 이상 $(u_j + 1)(1/2)^m$ 이하이고 $-m \le u_j(1/2)^m$, $(u_j + 1)(1/2)^m \le m$이다. 이 범위는 $v_j \in \{2u_j, 2u_j + 1\}$에 대한 두 범위 "$v_j(1/2)^{m+1}$ 이상 $(v_j + 1)(1/2)^{m+1}$ 이하"의 합집합이므로, $x_j$가 드는 쪽의 $v_j$ 가운데 작은 것을 잡는다. 두 끝이 $-m$과 $m$ 사이에 있으므로 이 범위는 $\mathbf{P}_{m+1}$의 $j$번째 축의 작은 구간이고, $v_1, \dots, v_n$이 정하는 $\mathbf{P}_{m+1}$의 작은 상자는 $x$를 품고 $R_\alpha$에 포함되므로 $U$에 포함된다. 따라서 $x \in E_{m+1}$이다.

(ii): $K = \emptyset$이면 $M = 1$로 둔다. $K \ne \emptyset$이면 어림 (4)의 (i)에 의해 $K_\rho \subseteq U$인 양수 $\rho$가 있다. $K$는 유계이므로(하이네–보렐 (3)) 하이네–보렐 (2)와 [[archimedean-property]]에 의해 $K \subseteq Q_M$이고 $\sqrt{n} \le \rho M$인 자연수 $M$이 있다. $M \le m$이면 $K \subseteq Q_m$이고, $m \le 2^m$이므로([[darboux-sums-and-mesh-on-a-box]]의 (14)) $\sqrt{n}\operatorname{mesh}\mathbf{P}_m = \sqrt{n}(1/2)^m \le \sqrt{n}/m \le \rho$이다. $x \in K$라 하자. 분할 (3)에 의해 $x \in R_\alpha$인 $\mathbf{P}_m$의 작은 상자가 있고, $R_\alpha \cap K \ne \emptyset$이므로 어림 (4)의 (ii)에 의해 $R_\alpha \subseteq K_\rho \subseteq U$이다. 그래서 $x \in E_m$이다. $U$의 점 $x$에서 $K = \{x\}$로 두면(콤팩트 (8)) $x$는 어떤 $E_m$에 든다. $(E_m)$이 소진열이라는 것은 (i)이고, 소진열 $(K_m)$에서는 $K \subseteq E_M$인 $M$과 $E_M \subseteq K_m$인 $m$을 잡는다.

**2의 증명.** (i): $f$가 상자마다 적분가능하고 $K \in \mathcal{K}(U)$라 하자. (1)의 (ii)에 의해 $K \subseteq E_m$인 $m$이 있다. $\Lambda_m = \emptyset$이면 $K = \emptyset$이고, 집합적분 (3)에 의해 $f$는 $K$ 위에서 리만 적분가능하다. $\Lambda_m \ne \emptyset$이면 그 유한 개의 원소에 번호를 붙인다. $f$는 각 $R_\alpha$에서 리만 적분가능하고(집합적분 (2)), 서로 다른 두 작은 상자의 교집합은 공집합이거나 퇴화 상자이므로(분할 (5)) 부피가 $0$이다(부피 0 (1)). 성질 (5)에 의해 $f$는 $E_m$ 위에서 리만 적분가능하고, 집합적분 (6)에 의해 $K$ 위에서도 그렇다. 거꾸로 $U$에 포함되는 비퇴화 닫힌 상자는 $\mathcal{K}(U)$의 원소이므로, 집합적분 (2)에 의해 $f$는 상자마다 적분가능하다. $C \subseteq U$가 콤팩트이면 $C \subseteq E_m$인 $m$이 있고, $f$는 $E_m$ 위에서 유계이므로(집합적분 (1)) $C$ 위에서도 유계이다.

(ii): [[continuous-functions-on-a-box-are-integrable]]의 (4)이다.

(iii): $R \subseteq U$를 비퇴화 닫힌 상자라 하자. 가정의 상자 $B$ 전체에 대한 $\operatorname{Int} B$들은 $R$를 덮는 열린집합이고(상자 (5)) $R$는 콤팩트이므로, 콤팩트 (3)에 의해 $R \subseteq \operatorname{Int} B_1 \cup \dots \cup \operatorname{Int} B_N$인 그런 상자 $B_1, \dots, B_N$이 있다. $f$는 각 $B_i$에서 유계이므로 $R$에서 유계이다. $f|_R$가 불연속인 점의 집합을 $D$, $f|_{B_i}$가 불연속인 점의 집합을 $D_i$라 하자. $x \in D$이면 $x \in \operatorname{Int} B_i$인 $i$가 있다. $f|_{B_i}$가 $x$에서 연속이라면, $x$에 가까운 $R$의 점은 모두 $B_i$의 점이므로 $f|_R$도 $x$에서 연속이 되어 모순이다. 그래서 $D \subseteq D_1 \cup \dots \cup D_N$이다. 판정 (1)에 의해 $D_i$는 영집합이고, 영집합 (5), (2)에 의해 $D$도 영집합이다. 다시 판정 (1)에 의해 $f$는 $R$에서 리만 적분가능하다.

(iv): $U$에 포함되는 비퇴화 닫힌 상자마다 선형 (3)과 절댓값 (1), (2), (3)을 쓴다. $V$에 포함되는 상자는 $U$에 포함된다.

(v): $R \subseteq U$를 비퇴화 닫힌 상자라 하자. $f|_R$가 $x$에서 연속이면 $\theta$가 $f(x)$에서 연속이므로 $(\theta \circ f)|_R$도 $x$에서 연속이다. 그래서 유계함수 $(\theta \circ f)|_R$의 불연속점의 집합은 $f|_R$의 것에 포함되고, 판정 (1)과 영집합 (2)에 의해 $\theta \circ f$는 $R$에서 리만 적분가능하다. $D = \mathbb{R}$이면, $R$에서 $|f| \le \beta$인 $\beta > 0$에 대하여 $\theta$는 $[-\beta, \beta]$에서 유계이므로([[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수의 유계]]) $\theta \circ f$는 $R$에서 유계이다.

**3의 증명.** (i): $K_m \subseteq K_{m+1}$이고 $0 \le f$이므로 성질 (8)에 의해 수열은 단조증가이다. 그 극한은 $\sup\{\int_{K_m} f : m \in \mathbb{N}\}$이고, $K_m \in \mathcal{K}(U)$이므로 $\int_U f$ 이하이다(확장 (5)의 (vi)). $K \in \mathcal{K}(U)$이면 (1)의 (ii)에 의해 $K \subseteq K_m$인 $m$이 있고 성질 (8)에 의해 $\int_K f \le \int_{K_m} f$이므로, 다시 확장 (5)의 (vi)에 의해 $\int_U f$는 그 극한 이하이다.

(ii): $0 \le f^+ \le |f|$이므로 모든 $K \in \mathcal{K}(U)$에서 $\int_K f^+ \le \int_K |f| \le \int_U |f|$이고(성질 (2)), 따라서 $\int_U f^+ \le \int_U |f| < \infty$이다. $f^-$도 같다. 모든 $m$에서 $\int_{K_m} |f| = \int_{K_m} f^+ + \int_{K_m} f^-$이므로(성질 (1)) (i)과 확장 (7)의 (iv)에 의해 $\int_U |f| = \int_U f^+ + \int_U f^-$이다. $K \in \mathcal{K}(U)$라 하고 $a = \int_U f^+ - \int_K f^+$, $b = \int_U f^- - \int_K f^-$로 두면 $a$, $b$는 $0$ 이상인 실수이고
$$
\begin{aligned}
&\Bigl|\int_U f - \int_K f\Bigr| = |a - b| \\
&\quad \le a + b \\
&\quad = \int_U |f| - \int_K |f|
\end{aligned}
$$
이다. $K = K_m$으로 두면 (i)에 의해 오른쪽이 $0$으로 가므로 $\int_{K_m} f$는 $\int_U f$로 수렴한다.

**4의 증명.** (2)의 (iv)에 의해 나오는 함수는 모두 상자마다 적분가능하다.

(i): 모든 $m$에서 $\int_{E_m}(f + g) = \int_{E_m} f + \int_{E_m} g$, $\int_{E_m} kf = k\int_{E_m} f$이므로(성질 (1)) (3)의 (i)과 확장 (7)의 (iv)에서 두 등식이 나온다. $f \le g$이면 $\int_{E_m} f \le \int_{E_m} g$이고(성질 (2)), 같은 (iv)를 쓴다.

(ii): $|kf| = |k||f|$이고, $|f + g|$, $|f - g|$, $|\max(f, g)|$, $|\min(f, g)|$는 모두 $|f| + |g|$ 이하이다. (i)에 의해 이 함수들의 $U$ 위의 적분은 $\infty$보다 작다. 성질 (1), (2), (3)에 의해 모든 $m$에서 $E_m$ 위의 적분에 대한 같은 등식과 부등식이 성립하고, (3)의 (ii)와 [[limit-of-sum-and-product]], [[limit-of-sequence]]에 의해 $m$을 크게 한 극한에서도 성립한다.

(iii): $\int_U |h| \le \int_U g < \infty$는 (i)이고, $\bigl|\int_U h\bigr| \le \int_U |h|$는 (ii)이다. 둘째 문장은 $|hf| \le \beta|f|$에 첫째 문장과 (i)을 쓴 것이다. $U \ne \emptyset$이면 $0 \le \beta$이고, $U = \emptyset$이면 모든 적분이 $0$이다.

**5의 증명.** (i): $\mathcal{K}(V) \subseteq \mathcal{K}(U)$이므로 확장 (5)의 (vi)에 의해 $\int_V f \le \int_U f$이다. 둘째 문장은 이것을 $|f|$에 쓴 것이다.

(ii): $\partial K$는 부피가 $0$이고(조르당 (5)), [[boundary]]의 (2)에 의해 $\chi_K$는 $\partial K$에 들지 않는 점의 어떤 근방에서 상수이므로 그 점에서 연속이다. [[continuous-except-on-content-zero-is-integrable]]의 (1)에 의해 $\chi_K$는 모든 비퇴화 닫힌 상자에서 리만 적분가능하고, (2)의 (iv)에 의해 $\chi_K f$는 상자마다 적분가능하다. $L \in \mathcal{K}(U)$이고 $K \subseteq L$이면, $L$을 품는 비퇴화 닫힌 상자에서 $(\chi_K f)|_L$을 $0$으로 늘인 함수는 $f|_L$을 $0$으로 늘인 함수와 $\chi_K$의 곱이므로 집합적분 (6)에 의해 $\int_L \chi_K f = \int_K f$이다. $f$ 대신 $|f|$로도 그렇다. $K \subseteq E_m$인 모든 $m$에서 $\int_{E_m} \chi_K |f| = \int_K |f|$이고, (3)의 (i)에 의해 $\int_U |\chi_K f| = \int_K |f| < \infty$이다. (3)의 (ii)에 의해 $\int_U \chi_K f = \int_K f$이다.

(iii): $K \in \mathcal{K}(U)$라 하자. $K_1 = K \cap V_1 = K \cap (\mathbb{R}^n - V_2)$은 콤팩트 집합 $K$와 닫힌집합의 교집합으로서 닫혀 있고 유계이므로 콤팩트이다(하이네–보렐 (3)). $x \in \partial K_1$이면 $K_1$이 닫혀 있으므로 $x \in K_1$이다([[boundary-closure-and-cluster-points|경계와 폐포]]의 (6)). $x \in \operatorname{Int} K$라면 $\operatorname{Int} K \cap V_1$은 $K_1$에 포함되는 $x$의 근방이어서 $x \notin \partial K_1$이 되므로, $x \in K - \operatorname{Int} K \subseteq \partial K$이다(같은 항목의 (3)). 곧 $\partial K_1 \subseteq \partial K$이고, 조르당 (5)와 부피 0 (1)에 의해 $K_1$은 조르당 가측이다. 그래서 $K_1 \in \mathcal{K}(V_1)$이고, 같은 까닭으로 $K_2 = K \cap V_2 \in \mathcal{K}(V_2)$이다. $K_1 \cap K_2 = \emptyset$이므로 성질 (4)에 의해
$$
\int_K f = \int_{K_1} f + \int_{K_2} f
$$
이고, $0 \le f$이면 이것은 $\int_{V_1} f + \int_{V_2} f$ 이하이다. 따라서 $\int_U f \le \int_{V_1} f + \int_{V_2} f$이다. 거꾸로 $L_i \in \mathcal{K}(V_i)$이면 $L_1 \cup L_2 \in \mathcal{K}(U)$이고 $\int_{L_1} f + \int_{L_2} f = \int_{L_1 \cup L_2} f \le \int_U f$이므로, 확장 (6)의 (i)에 의해 $\int_{V_1} f + \int_{V_2} f \le \int_U f$이다. 절대적분가능에 관한 문장은 이것을 $|f|$, $f^+$, $f^-$에 쓰고 확장 (3)의 (iii)을 쓴 것이다.

**6의 증명.** (먼저) $N$이 $U$에서 뺄 수 있는 집합이고 $K \subseteq U$가 콤팩트이면 $K \cap N$은 콤팩트이고 부피가 $0$이다. $K \cap N = K \cap (\mathbb{R}^n - (U - N))$은 닫혀 있고 유계이다. $K \subseteq E_m$인 $m$을 잡으면 $K \cap N$은 유한 개의 집합 $R_\alpha \cap N$($\alpha \in \Lambda_m$)의 합집합에 포함되고, 각각의 부피가 $0$이므로 부피 0 (2), (1)에 의해 그 부피가 $0$이다($\Lambda_m = \emptyset$이면 $K = \emptyset$이다).

(i): 유한집합은 닫혀 있고 부피가 $0$이다([[open-set-in-metric-space]]의 (5), 부피 0 (1)). $H = \{x \in \mathbb{R}^n : x_j = c\}$에 들지 않는 점 $x$에서 $r = |x_j - c|$로 두면 [[euclidean-metric-on-rn]]의 (3)에 의해 $B(x, r) \cap H = \emptyset$이므로 $H$는 닫혀 있고 $U - H$는 열린집합이다. $R$가 닫힌 상자이면 $H \cap R$는 공집합이거나, $R$의 $j$번째 좌표의 범위를 $c$ 하나로 바꾼 퇴화 닫힌 상자이므로 부피가 $0$이다. $U - (N_1 \cup N_2) = (U - N_1) \cap (U - N_2)$는 열린집합이고, $(N_1 \cup N_2) \cap R$의 부피는 부피 0 (2)에 의해 $0$이다. $V - (N \cap V) = V \cap (U - N)$은 열린집합이고, $V$에 포함되는 상자는 $U$에 포함된다.

(ii): 첫 문장은 (2)의 (iv)이다. $0 \le f$라 하자. (5)의 (i)에 의해 $\int_{U - N} f \le \int_U f$이다. $K \in \mathcal{K}(U)$이고 $\varepsilon > 0$이라 하자. $K$ 위에서 $f \le \beta$인 $\beta > 0$을 잡는다. $K \cap N$은 콤팩트이고 부피가 $0$이므로 $\mathbb{R}^n$의 영집합이고([[null-sets-and-content-zero]]의 (1)), 영집합 (1)의 (iii)에 의해 $K \cap N \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$이고 $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon/\beta$인 비퇴화 닫힌 상자의 열 $(C_j)$가 있다. 콤팩트 (3)에 의해 $K \cap N \subseteq W = \operatorname{Int} C_1 \cup \dots \cup \operatorname{Int} C_l$인 자연수 $l$이 있다. $K' = K - W$로 두면 $K'$은 $K$와 닫힌집합의 교집합이므로 콤팩트이고, 연산 (2), (4)에 의해 $W$와 $K'$은 조르당 가측이며, $K' \cap N = \emptyset$이다. 그래서 $K' \in \mathcal{K}(U - N)$이다. $K$는 서로소인 $K'$과 $K \cap W$의 합집합이므로 성질 (4), (2)와 연산 (3), (4), (5)에 의해
$$
\begin{aligned}
&\int_K f = \int_{K'} f + \int_{K \cap W} f \\
&\quad \le \int_{U - N} f + \beta \operatorname{vol}(K \cap W) \\
&\quad \le \int_{U - N} f + \beta \sum_{j=1}^{l} \operatorname{vol}(C_j) \\
&\quad \le \int_{U - N} f + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $\int_K f \le \int_{U - N} f$이고, $K$에 대한 상한을 잡으면 $\int_U f \le \int_{U - N} f$이다. 절대적분가능에 관한 문장은 이것을 $|f|$, $f^+$, $f^-$에 쓴 것이다.

(iii): (⇒) 첫 조건은 (2)의 (iv)이고, 리만 적분가능한 함수는 유계이다. (⇐) $R \subseteq U$를 비퇴화 닫힌 상자, $\beta > 0$을 $R$에서 $|f| \le \beta$인 실수, $\varepsilon > 0$이라 하자. (ii)의 증명에서 $K = R$로 두고 부피의 합이 $\varepsilon$보다 작은 $C_1, \dots, C_l$로 만든 $W$를 쓰면, $K' = R - W \in \mathcal{K}(U - N)$이고 $\operatorname{vol}(R \cap W) \le \varepsilon$이다. $R$ 위의 함수 $f_1$을 $K'$에서 $f$이고 $R \cap W$에서 $0$인 함수, $f_2 = f|_R - f_1$이라 하자. (2)의 (i)에 의해 $f$는 $K'$ 위에서 리만 적분가능하므로 $f_1$은 $R$에서 리만 적분가능하다(집합적분 (1)). $|f_2| \le \beta \chi_{R \cap W}$이고 $\chi_{R \cap W}$의 $R$ 위의 적분은 $\operatorname{vol}(R \cap W)$이므로(조르당 (1)), 적분 (7)과 선형 (1), (3)에 의해 $f_2$의 상적분은 $\beta\varepsilon$ 이하이고 하적분은 $-\beta\varepsilon$ 이상이다. 선형 (2)에 의해
$$
\begin{aligned}
&\int_R f_1 - \beta\varepsilon \le \underline{\int_R} f \\
&\quad \le \overline{\int_R} f \le \int_R f_1 + \beta\varepsilon
\end{aligned}
$$
이므로 $f$의 상적분과 하적분의 차는 $2\beta\varepsilon$ 이하이다. $\varepsilon$은 아무 양수이고 $\beta$는 $\varepsilon$과 관계없으므로 둘은 같고, $f$는 $R$에서 리만 적분가능하다.

(iv): $K \in \mathcal{K}(U)$라 하고 $K \subseteq E_m$인 $m$을 잡자. $E \cap K$는 유한 개의 영집합 $E \cap R_\alpha$($\alpha \in \Lambda_m$)의 합집합에 포함되므로 영집합이다(영집합 (5), (2)). $K - (E \cap K)$의 모든 점에서 $f \le g$이므로 따름 (2)의 (iv)에 의해 $\int_K f \le \int_K g$이다. $K = E_m$으로 두고 (3)의 극한을 잡으면 $\int_U f \le \int_U g$이다. $U - E$에서 $f = g$이면 양쪽 부등식을 쓰고, $|f|$와 $|g|$에도 쓰면 $\int_U |f| = \int_U |g|$이다.

**7의 증명.** (i): $f$가 $x \in U$에서 연속이라 하고, $x \in \operatorname{Int} R$인 비퇴화 닫힌 상자 $R \subseteq U$를 잡자. $0 \le \int_R f \le \int_U f = 0$이므로 따름 (3)의 (i)에 의해 $0 < f(y)$인 $R$의 점 $y$는 모두 $f|_R$의 불연속점이다. $f|_R$는 $x$에서 연속이므로 $f(x) = 0$이다.

(ii): $h = f - g$로 두면 모든 비퇴화 닫힌 상자 $R \subseteq U$에서 $\int_R h \le 0$이다. $h$가 $x \in U$에서 연속이고 $0 < h(x)$라 하자. $x$를 품는 비퇴화 닫힌 상자 $R \subseteq U$를 작게 잡아 $R$의 모든 점에서 $h(x)/2 \le h$가 되게 하면, 적분 (3)에 의해 $0 < (h(x)/2)\operatorname{vol}(R) \le \int_R h$가 되어 모순이다. 그래서 $h$의 연속점에서 $h(x) \le 0$이다. $R \subseteq U$를 비퇴화 닫힌 상자라 하자. $x \in \operatorname{Int} R$이고 $h|_R$가 $x$에서 연속이면 $h$도 $x$에서 연속이다. 따라서 $E \cap R$은 $\partial R$와 $h|_R$의 불연속점의 집합의 합집합에 포함된다. 앞의 것은 부피가 $0$이고(조르당 (4), (5)) 뒤의 것은 영집합이므로(판정 (1)), [[null-sets-and-content-zero]]의 (1)과 영집합 (5), (2)에 의해 $E \cap R$은 영집합이다. 마지막 문장은 (6)의 (iv)이다.

**8의 증명.** 이 증명에서만 $U$ 위의 리만 적분을 $I(f)$로 쓴다. $U$를 품는 비퇴화 닫힌 상자 $R_0$을 잡는다.

(ii): $|f| \le \beta$인 $\beta > 0$과 $\varepsilon > 0$을 잡자. 어림 (3)의 (ii)와 (2)에 의해 $R_0$의 어떤 분할에서 $U$에 포함되는 작은 상자의 합집합 $K$는 $\operatorname{vol}(U) - \varepsilon < \operatorname{vol}(K)$를 만족하고, $K \in \mathcal{K}(U)$이다. $f$를 $0$으로 늘인 함수의 $R_0$로의 제한을 $F$, $f|_K$를 $0$으로 늘인 함수의 것을 $F_1$, $F_2 = F - F_1$이라 하면, (2)의 (i)에 의해 $F_1$은 리만 적분가능하고 $|F_2| \le \beta\chi_{U - K}$이며 $\operatorname{vol}(U - K) < \varepsilon$이다(연산 (3)). (6)의 (iii)의 증명과 같은 계산으로 $F$의 상적분과 하적분의 차는 $2\beta\varepsilon$ 이하이다. 그래서 $F$는 리만 적분가능하고, $f$는 $U$ 위에서 리만 적분가능하다.

(i): 집합적분 (6), (2)에 의해 $f$는 $U$에 포함되는 모든 비퇴화 닫힌 상자에서 리만 적분가능하고, 집합적분 (1)에 의해 $|f| \le \beta$인 $\beta > 0$이 있다. 먼저 $0 \le f$라 하자. 성질 (8)에 의해 모든 $K \in \mathcal{K}(U)$에서 $\int_K f \le I(f)$이므로 $\int_U f \le I(f)$이다. $\varepsilon > 0$에 대하여 (ii)의 증명의 $K$를 잡으면 성질 (4), (2)에 의해 $I(f) = \int_K f + \int_{U - K} f \le \int_U f + \beta\varepsilon$이다. $\varepsilon$은 아무 양수이므로 두 값은 같다. 일반의 $f$에서는 성질 (1), (3)과 $f^+ = (|f| + f)/2$, $f^- = (|f| - f)/2$에 의해 $|f|$, $f^+$, $f^-$가 $U$ 위에서 리만 적분가능하므로, $\int_U |f| = I(|f|) < \infty$이고 $\int_U f = I(f^+) - I(f^-) = I(f)$이다.

**9의 증명.** $\hat{J} = \{te_1 : t \in J\}$, $\hat{f}(te_1) = f(t)$로 쓴다. $\hat{J}$는 $\mathbb{R}^1$의 열린집합이다([[derivative-in-one-variable-and-total-derivative]]의 (1)). $c \le d$인 실수에 대하여 $R_{c,d} = \{te_1 : c \le t \le d\}$로 쓰면, 상자 (7)에 의해 $\mathbb{R}^1$의 닫힌 상자는 정확히 이런 집합이고 비퇴화인 것은 $c < d$일 때이다. $J$는 구간이므로 $R_{c,d} \subseteq \hat{J}$인 것은 정확히 $c, d \in J$일 때이다.

(i): [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분]]의 (1)의 (iv)에 의해 $\hat{f}$가 $R_{c,d}$에서 리만 적분가능한 것은 정확히 $f$가 $[c, d]$에서 리만 적분가능할 때이고, 그때 $\int_{R_{c,d}} \hat{f} = \int_c^d f$이다.

(ii): $T = \{\int_c^d f : c, d \in J,\ c < d\}$로 두자. $R_{c,d} \in \mathcal{K}(\hat{J})$이므로 $\sup T \le \int_J f$이다. $K \in \mathcal{K}(\hat{J})$가 공집합이 아니면, $te_1$에서의 값이 $t$인 연속함수는 $K$에서 최솟값 $c_0$과 최댓값 $d_0$을 갖고(하이네–보렐 (4)) $c_0, d_0 \in J$이다. $J$는 열린집합이므로 $c < c_0$, $d_0 < d$인 $c, d \in J$가 있고, $K \subseteq R_{c,d}$이므로 성질 (8)에 의해 $\int_K \hat{f} \le \int_c^d f \le \sup T$이다. 그래서 $\int_J f = \sup T$이다. 확장 (5)의 (iii), (iv)와 [[improper-integral-of-nonnegative-function]]의 (6)에서 (ii)가 나온다.

(iii): 앞의 문장은 (ii)를 $|f|$에 쓴 것이다. $f$의 이상적분이 절대수렴한다고 하자. 그러면 이상적분은 수렴한다([[absolute-convergence-of-improper-integrals]]의 (2)). 그 값을 $I$라 하고 $\varepsilon > 0$이라 하자. [[improper-integral-on-open-interval]]의 (3)의 $r < s$를 잡고, (ii)의 증명에 의해 $\int_J |f| - \varepsilon < \int_{c'}^{d'} |f|$인 $c' < d'$을 잡는다. $c = \min\{r, c'\}$, $d = \max\{s, d'\}$로 두면 $\bigl|\int_c^d f - I\bigr| < \varepsilon$이고, (3)의 (ii)와 성질 (8)에 의해 $\bigl|\int_J f - \int_c^d f\bigr| \le \int_J |f| - \int_c^d |f| < \varepsilon$이다. 그래서 $\bigl|\int_J f - I\bigr| < 2\varepsilon$이고, $\varepsilon$은 아무 양수이므로 $\int_J f = I$이다.
:::

## 예시와 반례

:::example[열린 원판의 정해진 소진열]
$U = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 < 1\}$이라 합시다. $E_1(U)$는 한 변이 $\tfrac{1}{2}$인 모눈의 칸 가운데 $U$에 드는 것의 합집합이고, 원점에 닿는 네 칸뿐이므로 $\operatorname{vol}(E_1(U)) = 1$입니다. 나머지 칸에는 $|x_1| = 1$이거나 $|x_2| = 1$인 점이 있어 $U$에 들지 못합니다.

한 변이 $\tfrac{1}{4}$인 모눈에서는 한 사분면에 $8$칸씩 모두 $32$칸이 들어서 $\operatorname{vol}(E_2(U)) = 2$이고, 한 변이 $\tfrac{1}{8}$이면 한 사분면에 $41$칸씩 모두 $164$칸이 들어서 $\operatorname{vol}(E_3(U)) = \tfrac{41}{16}$입니다. $f = 1$로 두면 (3)과 (8)에 의해 이 값들은 $U$의 부피로 갑니다.
:::

:::example[정의역에 따라 달라지는 상자마다 적분가능]
$(-1, 1)$ 위의 함수 $f$를 $x \ne 0$이면 $f(x) = \dfrac{1}{\sqrt{|x|}}$, $f(0) = 0$으로 정합시다. $f$는 $[-\tfrac{1}{2}, \tfrac{1}{2}]$에서 유계가 아니므로 $(-1, 1)$에서 상자마다 적분가능하지 않고, $\int_{(-1, 1)} f$는 정해지지 않습니다.

그런데 $N = \{0\}$을 뺀 $U = (-1, 0) \cup (0, 1)$에서는 $f$가 연속이므로 상자마다 적분가능합니다. (5)의 (iii)과 (9)에 의해
$$
\begin{aligned}
&\int_U f \\
&\quad = \int_{-1}^{0} \frac{dx}{\sqrt{-x}} + \int_0^1 \frac{dx}{\sqrt{x}} \\
&\quad = 2 + 2 = 4
\end{aligned}
$$
입니다. 그래서 유계가 아닌 점이 있는 함수를 적분하려면 그 점을 정의역에서 먼저 뺍니다. (6)의 (iii)에 유계 조건이 있는 까닭이 이것입니다. 거꾸로 어떤 함수가 $U$에서 상자마다 적분가능하면, 뺄 수 있는 집합을 빼도 적분은 달라지지 않습니다.
:::

:::example[값이 무한대인 적분]
$(0, 1)$에서 $f(x) = \dfrac{1}{x}$은 연속이고 $0$ 이상이므로 $\int_{(0, 1)} f$가 있습니다. $0 < c < 1$에서 $[c, \tfrac{1}{2}]$ 위의 적분은 $c$를 $0$에 가깝게 할 때 한없이 커지므로 값은 $\infty$입니다. 이상적분 항목에서는 발산하는 적분에 기호를 쓰지 않지만, 이 항목에서는 $0$ 이상인 함수라면 $\infty$라는 값을 적습니다. $\mathbb{R}^n$ 전체에서 값이 $1$인 함수의 적분도 $\infty$입니다.
:::

:::counterexample[수렴하지만 절대적분가능하지 않은 이상적분]
$(0, \infty)$ 위의 함수 $f$를, 자연수 $k$에 대하여 $k - 1 < x \le k$이면 $f(x) = \dfrac{(-1)^k}{k}$로 정합시다. $f$는 유계인 구간에서 유한 개의 점을 빼면 연속이고 $|f| \le 1$이므로 상자마다 적분가능합니다. $f$의 이상적분은 [[alternating-series-test|교대급수 판정법]]에 의해 수렴합니다. 그러나 $\int_{(0, \infty)} |f|$는 $1 + \tfrac{1}{2} + \dots + \tfrac{1}{m}$ 이상이고, 이 합은 한없이 커지므로([[harmonic-series-diverges]]) $\infty$입니다. 그래서 $f$는 절대적분가능하지 않고, 이 항목의 $\int_{(0, \infty)} f$는 정해지지 않습니다.

안쪽에서 재는 순서를 바꾸면 까닭이 보입니다. $K$를 짝수 번째 칸들만 많이 담게 잡으면 $\int_K f$가 한없이 커지고, 홀수 번째 칸들만 담게 잡으면 한없이 작아집니다.
:::

:::counterexample[닫혀 있지 않은 영집합]
$U = (0, 1)$과 그 안의 유리수 전체의 집합 $N$을 봅시다. $N$에서 $1$, 나머지에서 $0$인 함수 $f$는 유계이고, $N$의 모든 점은 값이 $0$인 점들로 둘러싸여 있습니다. $N$은 영집합이고 $f$는 $N$ 밖에서 영함수와 같지만, $f$는 어느 비퇴화 닫힌 상자에서도 리만 적분가능하지 않습니다.

(6)의 (iii)과 어긋나지 않습니다. $U - N$이 열린집합이 아니고, $[\tfrac{1}{4}, \tfrac{3}{4}]$ 안의 유리수의 집합은 부피가 $0$이 아니어서 $N$은 뺄 수 있는 집합이 아닙니다. (6)의 (iv)와도 어긋나지 않습니다. 그곳에서는 두 함수가 모두 상자마다 적분가능하다는 것이 가정입니다.
:::

## 확인 질문

:::check[$0$ 이상이고 상자마다 적분가능한 함수의 적분이 $0$이면 그 함수는 모든 점에서 $0$인가?]
아닙니다. $\mathbb{R}$에서 $x = 0$이면 $1$이고 나머지에서 $0$인 함수는 상자마다 적분가능하고 적분이 $0$입니다. (7)의 (i)이 말하는 것은 연속인 점에서 값이 $0$이라는 것이고, $0$은 이 함수의 연속점이 아닙니다.
:::

:::check[$\mathbb{R}$에서 정수 전체의 집합은 뺄 수 있는 집합인가?]
그렇습니다. 여집합은 열린구간들의 합집합이므로 열린집합이고, 닫힌구간 하나에 드는 정수는 유한 개이므로 그 부피는 $0$입니다. $\mathbb{Z}$ 전체는 유계가 아니어서 부피가 $0$인 집합이 아니지만, (6)의 조건은 상자마다 묻습니다. 그래서 $\int_{\mathbb{R} - \mathbb{Z}} f = \int_{\mathbb{R}} f$를 쓸 수 있습니다.
:::
