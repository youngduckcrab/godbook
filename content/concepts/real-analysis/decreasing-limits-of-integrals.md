---
title: 0 으로 줄어드는 함수열의 적분
title_en: Integrals of Sequences Decreasing to Zero
aliases: [감소열의 적분의 극한, 단조 수렴과 리만 적분, 적분과 극한의 순서 바꾸기, 리만 적분의 단조 수렴, decreasing sequence of integrable functions, monotone convergence for the Riemann integral]
kind: theorem
field: real-analysis
msc: ["26B15", "26A42"]
level: undergrad
summary: "상자 위의 리만 적분가능한 함수들이 점마다 줄어들면서 영집합 밖에서 0 으로 가면 적분도 0 으로 간다. 열린집합 위에서는 첫 함수의 적분이 유한할 때 같은 결론이 성립한다. 여기에서 늘어나는 함수열의 적분이 극한함수의 적분으로 간다는 것과, 콤팩트 집합마다 고르게 수렴하고 한 함수로 눌리는 함수열의 적분의 극한을 얻는다. 극한함수가 적분가능하다는 것은 결론이 아니라 가정이다."
requires: [closed-box-in-rn, riemann-integral-on-a-box, integral-over-a-jordan-measurable-set, null-set-in-rn, integral-on-an-open-set, extended-nonnegative-reals, partition-of-a-box, properties-of-integral-over-jordan-sets, darboux-sums-and-mesh-on-a-box, jordan-measurable-set, absolute-value-and-product-on-a-box, set-of-content-zero, null-sets-and-content-zero, compact-space, jordan-measurable-set-operations]
proof: full
sources:
  - ref: blackstone-mikusinski-daniell-integral
    loc: "2절 Daniell Spaces, Lemma 2.5 와 그 증명 (p.2–3), Theorem 2.6 과 그 증명 (p.3–4)"
    checked: original
    note: "출처 Theorem 2.6 은 ℝᴺ 의 음이 아닌 simple function(반열린 상자의 지시함수의 일차결합)의 감소열이 모든 점에서 0 으로 수렴하면 적분이 0 으로 수렴한다고 진술한다. 이 항목의 (1)은 simple function 을 상자 위의 리만 적분가능한 함수로, 모든 점을 영집합 밖의 모든 점으로 바꾼 것이다. 출처의 증명은 함숫값이 α 보다 작은 점의 집합 A_n 의 차를 반열린 상자로 나누고, Lemma 2.5 로 그 부피의 합이 전체의 부피와 같다는 것을 써서 꼬리를 작게 한다. Lemma 2.5 의 증명은 상자를 조금 넓힌 열린집합들이 안쪽의 콤팩트 상자를 덮으므로 유한 개로 충분하다고 한다. 이 항목의 증명은 그 콤팩트 논법을 함수 쪽에 바로 쓴다. 불연속이 생기는 면들과 예외인 영집합을 부피의 합이 작은 열린 상자로 덮고, 나머지 점의 둘레에서는 하합에서 만든 계단함수가 상수라는 것을 써서 유한 개로 덮는다. 리만 적분가능한 함수를 하합의 계단함수로 바꾸는 단계와 (2)–(4)는 이 사이트가 앞 항목들로 증명한 것이다."
  - ref: lebl-basic-analysis-2
    loc: "10.4.2 소절, Theorem 10.4.3 의 증명 (p.118–119); 10.7.1 소절 Exercises, Exercise 10.7.6 의 힌트 (p.138); 11.2.2 소절, Proposition 11.2.11 (p.148)과 Example 11.2.13 뒤의 문단 (p.149)"
    checked: original
    note: "Theorem 10.4.3 의 증명은 진동이 ε 이상인 점의 콤팩트 집합을 부피의 합이 ε 보다 작은 유한 개의 열린 직사각형으로 덮고, 그 밖의 점은 진동이 작은 상자로 덮은 뒤 콤팩트성으로 유한 개를 고른다. (1)의 증명의 마지막 덮개가 같은 꼴이다. Exercise 10.7.6 의 힌트는 열린집합을 콤팩트 조르당 가측 집합의 증가하는 합집합으로 쓰고 극한을 잡으라고 하며, (2)와 (4)의 증명이 그 길을 따른다. Proposition 11.2.11(p.148)은 닫힌구간 위에서 고르게 수렴하는 리만 적분가능한 함수열의 적분의 극한이고, (4)는 이것을 열린집합의 콤팩트 부분집합마다 쓰고 바깥은 함수 g 로 누른 것이다. p.149 의 문단은 훨씬 약한 가정으로도 적분과 극한을 바꿀 수 있지만 그러려면 르베그 적분 같은 더 강한 적분이 필요하다고 적는다. 이 항목은 극한함수의 적분가능성을 가정하고 단조인 경우만 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 비퇴화 닫힌 상자와 그 위의 리만 적분은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]와 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이고, 조르당 가측 집합 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이며, $\mathbb{R}^n$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. 열린집합 $U \subseteq \mathbb{R}^n$에 대한 $\mathcal{K}(U)$, 상자마다 적분가능, 절대적분가능, $\int_U f$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $[0, \infty]$와 단조증가열의 극한은 [[extended-nonnegative-reals]]의 것이다. $E \subseteq U$가 **$U$의 상자마다 영집합**이라는 것은 $U$에 포함되는 모든 비퇴화 닫힌 상자 $R$에서 $E \cap R$이 $\mathbb{R}^n$의 영집합이라는 뜻으로 쓴다. $U$에 포함되는 $\mathbb{R}^n$의 영집합은 그렇다. $\emptyset$도 그렇다. (2)–(4)에서 $U$는 $\mathbb{R}^n$의 열린집합이고, 함수는 모두 $U$에서 상자마다 적분가능하다고 가정한다. 극한함수 $f$, $h$도 그렇게 가정한다.

1. (유계인 집합 위에서) $S \subseteq \mathbb{R}^n$이 조르당 가측이고(특히 비퇴화 닫힌 상자이고), 자연수 $m$마다 함수 $f_m : S \to \mathbb{R}$가 $S$ 위에서 리만 적분가능하며, $S$의 모든 점에서 $0 \le f_{m+1} \le f_m$이라 하자. $\mathbb{R}^n$의 영집합 $E$가 있어 $S - E$의 모든 점 $x$에서 수열 $(f_m(x))$가 $0$으로 수렴하면
   $$
   \lim_{m \to \infty} \int_S f_m = 0
   $$
   이다.
2. (열린집합 위에서) 모든 자연수 $m$에서 $0 \le f_{m+1} \le f_m$이고, $U$의 상자마다 영집합인 $E$가 있어 $U - E$의 모든 점 $x$에서 $(f_m(x))$가 $0$으로 수렴하며, $\int_U f_1 < \infty$라 하자. 그러면 모든 $\int_U f_m$은 실수이고 $\lim_{m \to \infty} \int_U f_m = 0$이다.
3. (단조인 열의 극한) $U$의 상자마다 영집합인 $E$가 있어 $U - E$의 모든 점 $x$에서 $(f_m(x))$가 $f(x)$로 수렴한다고 하자.
   - (i) 모든 $m$에서 $0 \le f_m \le f_{m+1}$이고 $0 \le f$이면, $m$번째 항이 $\int_U f_m$인 $[0, \infty]$의 원소열은 단조증가이고 그 극한은 $\int_U f$이다. 양쪽이 $\infty$인 경우도 포함한다.
   - (ii) 모든 $m$에서 $f_m \le f_{m+1}$이거나 모든 $m$에서 $f_{m+1} \le f_m$이고, $f_1$과 $f$가 절대적분가능하면, 모든 $f_m$은 절대적분가능하고 $\int_U |f - f_m|$은 $0$으로, $\int_U f_m$은 $\int_U f$로 수렴한다.
4. (콤팩트 집합마다 고르게, 한 함수로 눌러서) $0 \le g$이고 $\int_U g < \infty$이며 모든 $m$에서 $|h_m| \le g$라 하자. 모든 $K \in \mathcal{K}(U)$와 모든 양수 $\varepsilon$에 대하여 자연수 $M$이 있어, $M \le m$인 모든 $m$과 $K$의 모든 점 $x$에서 $|h_m(x) - h(x)| \le \varepsilon$이라 하자. 그러면 $h_m$과 $h$는 절대적분가능하고, $\int_U |h_m - h|$는 $0$으로, $\int_U h_m$은 $\int_U h$로 수렴한다.
:::

:::english
$n$ is a natural number; Riemann integrals over boxes and Jordan measurable sets, null sets in $\mathbb{R}^n$, and, for an open $U \subseteq \mathbb{R}^n$, the family $\mathcal{K}(U)$, integrability on every box, absolute integrability and $\int_U f$ are as in the corresponding entries. We say that $E \subseteq U$ is **null on every box of $U$** when $E \cap R$ is a null set in $\mathbb{R}^n$ for every nondegenerate closed box $R \subseteq U$; the empty set and every null set contained in $U$ are examples. In (2)–(4), $U$ is an open subset of $\mathbb{R}^n$ and all functions, including the limit functions $f$ and $h$, are assumed to be integrable on every box of $U$.

1. (On a bounded set) Let $S \subseteq \mathbb{R}^n$ be Jordan measurable (for instance a nondegenerate closed box), let $f_m : S \to \mathbb{R}$ be Riemann integrable on $S$ for every natural number $m$, and let $0 \le f_{m+1} \le f_m$ at every point of $S$. If there is a null set $E$ in $\mathbb{R}^n$ such that $(f_m(x))$ converges to $0$ for every $x \in S - E$, then
   $$
   \lim_{m \to \infty} \int_S f_m = 0.
   $$
2. (On an open set) Let $0 \le f_{m+1} \le f_m$ for every $m$, let $E$ be null on every box of $U$ with $(f_m(x))$ converging to $0$ for every $x \in U - E$, and let $\int_U f_1 < \infty$. Then every $\int_U f_m$ is real and $\lim_{m \to \infty} \int_U f_m = 0$.
3. (Limits of monotone sequences) Let $E$ be null on every box of $U$ and let $(f_m(x))$ converge to $f(x)$ for every $x \in U - E$.
   - (i) If $0 \le f_m \le f_{m+1}$ for every $m$ and $0 \le f$, then the sequence $\int_U f_m$ in $[0, \infty]$ is increasing with limit $\int_U f$. The case where both sides are $\infty$ is included.
   - (ii) If either $f_m \le f_{m+1}$ for every $m$ or $f_{m+1} \le f_m$ for every $m$, and $f_1$ and $f$ are absolutely integrable, then every $f_m$ is absolutely integrable, $\int_U |f - f_m|$ converges to $0$, and $\int_U f_m$ converges to $\int_U f$.
4. (Uniformly on compact sets, dominated by one function) Let $0 \le g$, $\int_U g < \infty$ and $|h_m| \le g$ for every $m$. Suppose that for every $K \in \mathcal{K}(U)$ and every $\varepsilon > 0$ there is an $M$ such that $|h_m(x) - h(x)| \le \varepsilon$ for all $m \ge M$ and all $x \in K$. Then $h_m$ and $h$ are absolutely integrable, $\int_U |h_m - h|$ converges to $0$, and $\int_U h_m$ converges to $\int_U h$.
:::

## 직관

방 안에 쌓인 눈이 녹고 있다고 합시다. 눈은 어느 자리에서도 다시 쌓이지 않고, 자리마다 언젠가는 거의 다 녹습니다. 그러면 남은 눈의 전체 양도 $0$으로 갈까요? 자리마다 녹는 때가 다르므로 바로 답할 수는 없습니다. 어떤 때에도 아직 덜 녹은 자리가 남아 있을 수 있습니다. (1)은 그래도 전체 양이 $0$으로 간다고 말합니다.

다시 쌓이지 않는다는 것이 요점입니다. 한 자리에서 높이가 $\varepsilon$ 아래로 내려가면 그 뒤로 계속 $\varepsilon$ 아래입니다. 높이가 자리마다 갑자기 바뀌지 않는다면 그 자리의 둘레도 함께 $\varepsilon$ 아래가 되고, 콤팩트성에 의해 유한 개의 자리의 둘레만 살피면 방 전체가 덮입니다. 유한 개의 때 가운데 가장 늦은 때가 지나면 모든 자리가 $\varepsilon$ 아래입니다.

리만 적분가능한 함수는 갑자기 바뀌는 곳이 있을 수 있습니다. 그래서 함수를 아래에서 받치는 계단함수로 바꿉니다. 계단함수가 뛰는 곳은 작은 상자의 면뿐이고, 면은 부피가 얼마든지 작은 상자들로 덮어 따로 셀 수 있습니다.

열린집합에서는 양이 바깥으로 달아날 수 있어서 $\int_U f_1 < \infty$라는 조건이 더 필요합니다. 처음 양이 유한하면 큰 콤팩트 집합 밖에 있는 양은 처음부터 작고, 줄어들기만 하므로 계속 작습니다.

## 증명

:::idea
(1)에서 $m$번째 함수를 오차 $\varepsilon(1/2)^m$으로 받치는 계단함수 $s_m$을 만들고, 다시 줄어들게 하려고 $t_m = \min(s_1, \dots, s_m)$으로 둡니다. 오차는 모두 더해도 $\varepsilon$보다 작습니다. $t_m$은 면에서 떨어진 점의 둘레에서 상수이므로, $t_m(x) < \varepsilon$이면 $x$의 둘레에서도 그렇습니다. 면들과 예외집합을 부피의 합이 작은 열린 상자들로 덮고 콤팩트성을 씁니다. (2)–(4)는 큰 콤팩트 집합 안에서 (1)이나 고른 수렴을 쓰고 밖을 $f_1$이나 $g$로 누릅니다.
:::

:::hint
모든 점 $x$에서 $f_m(x) - t_m(x) \le \sum_{i=1}^{m} (f_i(x) - s_i(x))$입니다. $t_m(x) = s_i(x)$인 $i \le m$을 잡고 $f_m(x) \le f_i(x)$를 써 보세요.
:::

:::proof
"상자 ($n$)", "분할 ($n$)", "적분 ($n$)", "집합적분 ($n$)", "성질 ($n$)", "영집합 ($n$)", "열린 적분 ($n$)"은 차례로 [[closed-box-in-rn]], [[partition-of-a-box]], [[riemann-integral-on-a-box]], [[integral-over-a-jordan-measurable-set]], [[properties-of-integral-over-jordan-sets]], [[null-set-in-rn]], [[integral-on-an-open-set]]의 번호이다.

**1의 증명.** (상자로 줄이기) $S \subseteq R$인 비퇴화 닫힌 상자 $R$를 잡고 $f_m$을 $0$으로 늘인 함수를 $R$로 제한하면, 집합적분 (1)에 의해 리만 적분가능하고 적분은 $\int_S f_m$이다. 이 함수들도 줄어들고 $0$ 이상이며, $R - S$에서는 $0$이므로 $R - E$의 모든 점에서 $0$으로 수렴한다. 그래서 $S = R$라고 해도 된다.

$f_1$은 유계이므로 $R$에서 $f_1 \le \beta$인 $\beta > 0$이 있다. $\varepsilon > 0$이라 하자.

(받치는 계단함수) 자연수 $m$마다 [[darboux-sums-and-mesh-on-a-box]]의 (14)의 (ii)에 의해, $R$의 $2^q$등분 균등 분할에 대한 $f_m$의 상합과 하합의 차가 $\varepsilon(1/2)^m$보다 작은 자연수 $q$가 있다. 가장 작은 것을 $q_m$, 그 분할을 $\mathbf{Q}_m$, 작은 상자를 $R^{[m]}_\alpha$라 하고 $c^{[m]}_\alpha = \inf f_m(R^{[m]}_\alpha)$로 둔다. $R$의 점 $x$에서
$$
\begin{aligned}
s_m(x) = \min\bigl\{&c^{[m]}_\alpha : \alpha \in \Lambda(\mathbf{Q}_m), \\
&x \in R^{[m]}_\alpha\bigr\}
\end{aligned}
$$
로 둔다. 분할 (1), (3)에 의해 이것은 공집합이 아닌 유한집합의 최솟값이고, $0 \le s_m \le f_m$이다. $x \in \operatorname{Int} R^{[m]}_\alpha$이면 분할 (5)에 의해 $x$를 품는 작은 상자는 $R^{[m]}_\alpha$뿐이므로 $s_m(x) = c^{[m]}_\alpha$이다. 닫힌 상자의 경계는 부피가 $0$이므로([[jordan-measurable-set]]의 (4), (5)) $s_m$은 $R^{[m]}_\alpha$ 위에서 부피가 $0$인 집합을 빼면 상수 $c^{[m]}_\alpha$이고, 성질 (6)과 집합적분 (4)에 의해 그 위에서 리만 적분가능하며 적분은 $c^{[m]}_\alpha \operatorname{vol}(R^{[m]}_\alpha)$이다. 서로 다른 작은 상자의 교집합은 부피가 $0$이므로 성질 (5)에 의해 $s_m$은 $R$에서 리만 적분가능하고 $\int_R s_m$은 $f_m$의 $\mathbf{Q}_m$에 대한 하합이다. $\int_R f_m$은 상합 이하이므로
$$
\int_R (f_m - s_m) < \varepsilon (1/2)^m
$$
이다.

(다시 줄어들게) $t_m = \min(s_1, \dots, s_m)$으로 두면, [[absolute-value-and-product-on-a-box]]의 (3)과 $m$에 대한 귀납으로 $t_m$은 리만 적분가능하고, $0 \le t_{m+1} \le t_m \le \beta$이다. $R$의 점 $x$에서 $t_m(x) = s_i(x)$인 $i \le m$을 잡으면 $f_m(x) \le f_i(x)$이고 $s_j \le f_j$이므로
$$
\begin{aligned}
&f_m(x) - t_m(x) \le f_i(x) - s_i(x) \\
&\quad \le \sum_{j=1}^{m} \bigl(f_j(x) - s_j(x)\bigr)
\end{aligned}
$$
이다. 적분하면 $\int_R f_m \le \int_R t_m + \sum_{j=1}^{m} \varepsilon(1/2)^j \le \int_R t_m + \varepsilon$이다.

(면들은 영집합) $F_m$을 $\mathbf{Q}_m$의 모든 작은 상자의 경계의 합집합이라 하자. $F_m$은 유한 개의 부피가 $0$인 집합의 합집합이므로 부피가 $0$이다([[set-of-content-zero]]의 (2)). [[null-sets-and-content-zero]]의 (1)은 $F_m$마다 $F_m$만으로 정해지는 상자 덮개열을 주고, $F_m$은 $m$으로 정해지므로, 영집합 (4)에 의해 $F = \bigcup_{m=1}^{\infty} F_m$은 영집합이다. 영집합 (5)에 의해 $E \cup F$도 영집합이고, 영집합 (1)의 (iii)에 의해 $E \cup F \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$이고 $\sum_{j=1}^{\infty} \operatorname{vol}(C_j) < \varepsilon$인 비퇴화 닫힌 상자의 열 $(C_j)$가 있다.

(덮개) $\mathbb{R}^n$의 열린집합 $G$ 가운데 "자연수 $m$이 있어 $G \cap R$의 모든 점 $y$에서 $t_m(y) < \varepsilon$"인 것 전체의 집합족을 $\mathcal{G}$라 하자. $\mathcal{G}$와 $\operatorname{Int} C_j$들이 $R$를 덮는다. $x \in R$가 $E \cup F$에 들면 어떤 $\operatorname{Int} C_j$에 든다. 들지 않으면 $f_m(x) < \varepsilon$인 $m$이 있고 $t_m(x) \le s_m(x) \le f_m(x) < \varepsilon$이다. $i \le m$마다 $x$를 품는 $\mathbf{Q}_i$의 작은 상자가 있고, $x \notin F_i$이므로 $x$는 그 내부에 든다. 이 $m$개의 내부의 교집합 $G$는 $x$를 품는 열린집합이고, $G$에서 $s_1, \dots, s_m$이 모두 상수이므로 $t_m$도 상수이다. 그 값이 $t_m(x) < \varepsilon$이므로 $G \in \mathcal{G}$이다.

$R$는 콤팩트이므로(상자 (3)) [[compact-space]]의 (3)에 의해 $R \subseteq W \cup G_1 \cup \dots \cup G_p$인 자연수 $l$과 $W = \operatorname{Int} C_1 \cup \dots \cup \operatorname{Int} C_l$, 그리고 유한 개의 $G_1, \dots, G_p \in \mathcal{G}$가 있다($p = 0$일 수 있다). $G_i$에 대한 번호를 $m_i$라 하고, $M$을 $m_1, \dots, m_p$ 이상인 자연수라 하자. $t_m$은 $m$에 따라 줄어드므로 $R - W$의 모든 점에서 $t_M < \varepsilon$이다. $R \cap W$의 부피는 [[jordan-measurable-set]]의 (6)과 [[jordan-measurable-set-operations]]의 (4), (5)에 의해 $\sum_{j=1}^{l} \operatorname{vol}(C_j) < \varepsilon$ 이하이므로, 성질 (4), (2)에 의해
$$
\begin{aligned}
&\int_R t_M = \int_{R - W} t_M + \int_{R \cap W} t_M \\
&\quad \le \varepsilon \operatorname{vol}(R) + \beta\varepsilon
\end{aligned}
$$
이다. 따라서 $M \le m$인 모든 $m$에서
$$
\begin{aligned}
&0 \le \int_R f_m \le \int_R f_M \\
&\quad \le \int_R t_M + \varepsilon \\
&\quad \le \varepsilon\,(\operatorname{vol}(R) + \beta + 1)
\end{aligned}
$$
이다. $R$와 $\beta$는 $\varepsilon$과 관계없으므로 $\int_R f_m$은 $0$으로 수렴한다.

**2의 증명.** 열린 적분 (4)의 (i)에 의해 $\int_U f_m \le \int_U f_1 < \infty$이다. $\varepsilon > 0$이라 하자. 상한의 정의에 의해 $\int_U f_1 - \varepsilon < \int_K f_1$인 $K \in \mathcal{K}(U)$가 있다. $0 \le f_1 - f_m$이므로 $\int_K (f_1 - f_m) \le \int_U (f_1 - f_m)$이고, 옮겨 적으면(열린 적분 (4)의 (ii))
$$
\begin{aligned}
&\int_U f_m - \int_K f_m \\
&\quad \le \int_U f_1 - \int_K f_1 < \varepsilon
\end{aligned}
$$
이다. $K$는 $U$에 포함되는 유한 개의 비퇴화 닫힌 상자로 덮이므로(열린 적분 (1)) $E \cap K$는 영집합이고(영집합 (5), (2)), (1)에 의해 $\int_K f_m$은 $0$으로 수렴한다. 그래서 충분히 큰 모든 $m$에서 $0 \le \int_U f_m < 2\varepsilon$이다.

**3의 증명.** (i): $x \in U - E$에서 단조증가인 수열 $(f_m(x))$의 극한이 $f(x)$이므로 $f_m(x) \le f(x)$이다. 열린 적분 (4)의 (i)과 (6)의 (iv)에 의해 $\int_U f_m$은 단조증가이고 $\int_U f$ 이하이므로, 그 극한 $A$도 $\int_U f$ 이하이다. $K \in \mathcal{K}(U)$라 하자. $g_m = \max(f - f_m, 0)$은 상자마다 적분가능하고(열린 적분 (2)의 (iv)) $0 \le g_{m+1} \le g_m$이며 $K - E$의 모든 점에서 $0$으로 수렴한다. (2)의 증명에서와 같이 $E \cap K$는 영집합이므로 (1)에 의해 $\int_K g_m$은 $0$으로 수렴한다. $f \le f_m + g_m$이므로
$$
\begin{aligned}
&\int_K f \le \int_K f_m + \int_K g_m \\
&\quad \le A + \int_K g_m
\end{aligned}
$$
이다. $A = \infty$이면 $\int_K f \le A$이고, $A$가 실수이면 $m$을 크게 하여 같은 부등식을 얻는다. $K$에 대한 상한을 잡으면 $\int_U f \le A$이다.

(ii): 줄어드는 경우는 $-f_m$, $-f$를 생각하면 되므로 $f_m \le f_{m+1}$이라 하자. $U - E$에서 $f_1 \le f_m \le f$이므로 $|f_m| \le |f_1| + |f|$이고, 열린 적분 (6)의 (iv)와 (4)의 (i)에 의해 $\int_U |f_m| < \infty$이다. $g_m = \max(f - f_m, 0)$으로 두면 $\int_U g_1 \le \int_U |f - f_1| < \infty$이므로 (2)에 의해 $\int_U g_m$은 $0$으로 수렴한다. $U - E$에서 $|f - f_m| = g_m$이므로 열린 적분 (6)의 (iv)에 의해 $\int_U |f - f_m| = \int_U g_m$이다. 끝으로 $\bigl|\int_U f - \int_U f_m\bigr| \le \int_U |f - f_m|$이다(열린 적분 (4)의 (ii)).

**4의 증명.** $x \in U$에서 $K = \{x\}$로 두면 $h_m(x)$는 $h(x)$로 수렴하므로 $|h(x)| \le g(x)$이다. 열린 적분 (4)의 (iii)에 의해 $h_m$, $h$는 절대적분가능하고, $u_m = |h_m - h|$는 $2g$ 이하이다. $\varepsilon > 0$이라 하고, $\int_U g - \varepsilon < \int_K g$인 $K \in \mathcal{K}(U)$를 잡자. (2)의 증명에서와 같이 $0 \le 2g - u_m$에서
$$
\begin{aligned}
&\int_U u_m - \int_K u_m \\
&\quad \le 2\int_U g - 2\int_K g < 2\varepsilon
\end{aligned}
$$
이다. 충분히 큰 모든 $m$에서 $K$ 위에서 $u_m \le \varepsilon/(1 + \operatorname{vol}(K))$이므로 $\int_K u_m \le \varepsilon$이고, $\int_U u_m < 3\varepsilon$이다. 그래서 $\int_U |h_m - h|$는 $0$으로 수렴하고, $\bigl|\int_U h_m - \int_U h\bigr| \le \int_U |h_m - h|$이다.
:::

## 예시와 반례

:::example[거듭제곱의 적분]
$[0, 1]$에서 $f_m(x) = x^m$은 줄어들고, $x < 1$이면 $0$으로 수렴합니다. $x = 1$에서는 값이 늘 $1$이지만 한 점은 영집합이므로 (1)을 쓸 수 있습니다. 실제로 $\int_0^1 x^m\,dx = \dfrac{1}{m + 1}$은 $0$으로 갑니다. 이 수렴은 $[0, 1)$에서 고르지 않습니다. 어떤 $m$에서도 $x^m > \tfrac{1}{2}$인 $x < 1$이 있습니다. 그래도 적분은 $0$으로 갑니다.
:::

:::example[아래에서 잘라 올라가기]
$(0, 1)$에서 $f(x) = \dfrac{1}{\sqrt{x}}$이고 $f_m(x) = \min\{f(x), m\}$이라 합시다. $f_m$은 늘어나면서 모든 점에서 $f$로 수렴합니다. $x < \dfrac{1}{m^2}$이면 $f_m(x) = m$이므로
$$
\begin{aligned}
&\int_{(0, 1)} f_m \\
&\quad = \frac{1}{m} + \Bigl(2 - \frac{2}{m}\Bigr) \\
&\quad = 2 - \frac{1}{m}
\end{aligned}
$$
이고, (3)의 (i)이 말하는 대로 $\int_{(0, 1)} f = 2$로 갑니다. 유계인 함수들의 적분으로 유계가 아닌 함수의 적분에 다가간 것입니다.
:::

:::counterexample[첫 함수의 적분이 무한대인 경우]
$\mathbb{R}$에서 $x > m$이면 $1$, 아니면 $0$인 함수를 $f_m$이라 합시다. $f_m$은 줄어들고 모든 점에서 $0$으로 수렴하지만, 모든 $m$에서 $\int_{\mathbb{R}} f_m = \infty$입니다. (2)의 가정 $\int_U f_1 < \infty$를 뺄 수 없습니다. 콤팩트 집합 $K$ 하나를 정해 놓고 보면 $\int_K f_m$은 $0$으로 갑니다. 양이 모두 $K$ 밖으로 달아난 것입니다.
:::

:::counterexample[줄어들지 않는 열]
$(0, 1)$에서 $0 < x < \dfrac{1}{m}$이면 $m$, 아니면 $0$인 함수를 $f_m$이라 합시다. 점 $x$를 정하면 $\dfrac{1}{x} \le m$인 모든 $m$에서 $f_m(x) = 0$이므로 $(f_m)$은 모든 점에서 $0$으로 수렴합니다. 그러나 적분은 모두 $1$입니다. $f_m$은 $m$에 따라 줄어들지 않고, 모든 $m$에서 $f_m \le g$이고 적분이 유한한 $g$도 없습니다. 콤팩트 집합 $K \subseteq (0, 1)$에서는 $m$이 크면 $f_m = 0$이므로 (4)의 고른 수렴은 성립하고, 어긋나는 것은 $g$로 누른다는 조건입니다.
:::

:::counterexample[극한함수가 적분가능하지 않은 경우]
$(0, 1)$의 유리수를 [[rationals-are-countable|유리수의 열거]]로 $r_1, r_2, \dots$로 늘어놓고, $r_1, \dots, r_m$에서 $1$, 나머지에서 $0$인 함수를 $f_m$이라 합시다. $f_m$은 상자마다 적분가능하고 적분이 $0$이며, 늘어나면서 유리수의 지시함수 $f$로 모든 점에서 수렴합니다. 그런데 $f$는 어느 비퇴화 닫힌 상자에서도 리만 적분가능하지 않으므로 $\int_{(0, 1)} f$가 없습니다. 그래서 (3)은 $f$가 상자마다 적분가능하다는 것을 가정에 둡니다. 이 정리를 쓸 때마다 극한함수가 적분가능한지 따로 확인해야 합니다.
:::

## 확인 질문

:::check[예외집합 $E$에서 수열 $(f_m(x))$가 양수로 수렴해도 (1)의 결론이 성립하는 까닭은?]
$E$의 점들은 부피의 합이 $\varepsilon$보다 작은 열린 상자들로 덮이고, 그 위에서 $t_M$은 $\beta$ 이하이므로 적분에 보태는 몫이 $\beta\varepsilon$ 이하입니다. $E$에서 값이 $0$으로 가는지는 증명에서 쓰이지 않습니다. 예를 들어 $f_m(x) = x^m$에서 $x = 1$이 그런 점입니다.
:::

:::check[$f_m$이 $0$ 이상이고 늘어나며 $\int_U f_m \le 5$이면, 극한함수 $f$가 상자마다 적분가능할 때 $\int_U f$는 얼마 이하인가?]
$5$ 이하입니다. (3)의 (i)에 의해 $\int_U f$는 $\int_U f_m$의 극한이고, $5$ 이하인 수들의 단조증가열의 극한은 $5$ 이하입니다. $f$가 절대적분가능하다는 것을 미리 알 필요가 없습니다.
:::
