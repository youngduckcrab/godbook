---
title: 부피가 0 인 집합 밖에서 연속인 함수의 적분가능성
title_en: Functions Continuous off a Set of Content Zero Are Integrable
aliases: [부피 0 인 집합 밖에서 연속, 불연속점이 부피 0 인 함수, 부피 0 인 집합에서만 다른 함수, functions continuous except on a set of zero content]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "ℝⁿ 의 비퇴화 닫힌 상자 R 위의 유계함수가 부피가 0 인 집합 밖의 모든 점에서 연속이면 리만 적분가능하다. 부피가 0 인 집합 밖에서 0 인 유계함수는 적분가능하고 적분이 0 이며, 적분가능한 함수를 부피가 0 인 집합 위에서만 바꾼 유계함수도 적분가능하고 적분이 같다. 부피가 0 인 집합 밖으로의 제한이 연속이어도 적분가능하다."
requires: [set, subset, set-operations, function, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, number-of-elements-is-unique, power-of-a-real-number, sum-over-a-finite-set, metric-space-examples, open-ball, open-set-in-metric-space, closed-set, interior-and-closure, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, heine-borel-in-rn, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, dirichlet-function, subboxes-and-covering-boxes, set-of-content-zero, darboux-sums-and-mesh-on-a-box, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Theorem 7.1.16 과 그 증명, trench_real_analysis.tex:32180–32281; Example 7.1.6, trench_real_analysis.tex:32285–32297; 7.1절 연습문제 18, trench_real_analysis.tex:32903–32916"
    checked: original
    note: "Trench 의 Theorem 7.1.16 은 직사각형 R 위에서 유계이고 R 의 zero content 부분집합 E 밖에서 연속인 f 가 R 위에서 적분가능하다고 진술한다. 이 항목의 (1)이 그것이고, E 가 R 에 포함된다는 가정은 두지 않았다. 출처의 증명은 덮개 T_j 를 R 안으로 자르고 '조금 키워서(enlarging slightly)' 식 (7.1.33)이 성립하게 한 뒤, T_j 의 끝점으로 만든 분할 𝐏_0 의 세분에서 작은 직사각형을 ∪T_j 쪽(B)과 나머지(C)로 나누어 C 위의 고른 연속을 쓴다. 이 항목의 증명은 같은 길을 따르되 키우는 양 η 를 식으로 정하고, 나머지 쪽을 콤팩트 집합 K_0 = R − ∪ Int B_j^{+η} 로 두며, 분할은 메시가 작은 아무 분할로 한다. 출처의 식 (7.1.35)는 B 쪽 작은 직사각형의 부피의 합을 Σ V(T_j) 와 등호로 적는데, T_j 들이 겹치면 이 등호는 성립하지 않을 수 있다(T_1 = T_2 이면 왼쪽은 V(T_1), 오른쪽은 2V(T_1)). 이 항목은 그 자리에 '작은 상자와 덮는 상자' 항목의 (1), (3)의 부등식을 쓴다. 출처가 'f is continuous on the compact set C' 라고 적는 것은 f 를 C 로 제한한 것이 연속이라는 뜻으로 읽어야 하고, 이 항목의 증명은 그것을 따로 보인다. 연습문제 18 의 (a)는 zero content 인 집합 밖에서 0 인 유계함수 h 의 적분이 0 이라는 것, (b)는 적분가능한 f 와 zero content 인 집합 밖에서 같은 유계함수 g 가 적분가능하고 적분이 같다는 것을 묻는다. 이 항목의 (2)와 (3)이 그것이다. 예시 '첫째 좌표로 나뉘는 계단 함수'는 선분 위에서만 연속이 아닌 함수가 적분가능하다는 것을 보이는 Example 7.1.6(대각선 위에서만 연속이 아닌 함수)과 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "10.1.6 소절, Exercise 10.1.5, Exercise 10.1.6, Exercise 10.1.8 (p.101); 10.4.2 소절, Theorem 10.4.3 과 그 증명 (p.118–119); 10.4.3 소절, Exercise 10.4.1, Exercise 10.4.3, Exercise 10.4.4, Exercise 10.4.5 (p.121)"
    checked: original
    note: "Lebl 의 Exercise 10.4.3 은 측도 0 인 닫힌집합 E ⊂ R 밖에서 0 인 유계함수의 적분을, Exercise 10.4.4 는 둘 다 적분가능한 f, g 가 측도 0 인 닫힌집합 밖에서 같으면 적분이 같다는 것을, Exercise 10.4.5 (a)는 측도 0 인 닫힌집합 E ⊂ R 에 대하여 제한 f|_{R∖E} 가 연속이면 f 가 적분가능하다는 것을 묻고, (b)는 E 가 닫혀 있지 않으면 그렇지 않은 예를 찾으라고 한다. 이 항목의 (4)는 E 를 부피가 0 인 집합(닫혀 있지 않아도 된다)으로 둔 꼴이고, 폐포도 부피가 0 이라는 것으로 증명한다. 반례 '유리수 점에서만 1 인 함수'는 (b)가 묻는 것과 같은 대상이다. Exercise 10.4.1 은 경계 위의 값이 적분에 상관없다는 것을 묻고, 확인 질문 '$(0, 0)$과 $(1, 1)$이 정하는 상자에서 네 변 위에서는 $1$, 나머지에서는 $0$인 함수의 적분은 무엇인가?'는 Exercise 10.1.6(∂R 밖에서 0 인 함수의 적분)과 같은 대상이다. 확인 질문 '모든 점에서 $3$이고 세 점에서만 $-5$인 함수의 적분은 무엇인가?'는 Exercise 10.1.5(원점에서만 1 인 함수의 적분)와 같은 발상이다. Exercise 10.1.8 은 퇴화한 직사각형을 공유하는 두 직사각형 위에서 적분가능한 함수가 합친 직사각형 위에서 적분가능하다는 것을 묻는다. 예시 '첫째 좌표로 나뉘는 계단 함수'의 두 조각이 그런 꼴이다. 출처 Theorem 10.4.3(p.118, 리만–르베그 정리: 닫힌 직사각형 위의 유계함수가 적분가능인 것은 정확히 불연속점의 집합이 측도 0 일 때)의 '측도 0 이면 적분가능' 방향은 (1)과 같은 꼴의 결론이고(부피가 0 인 집합은 측도 0 이다), 그 증명(p.119)도 나쁜 점들을 덮는 직사각형 유한 개와 나머지를 덮는 직사각형들의 끝점으로 분할을 만들어 두 쪽의 합을 따로 누르는 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(선택 없이 넓히는 양을 식으로 정한 증명, 그래프 항목의 가정을 적분가능으로 넓힌 것). 자기 검토에서 의미를 잃던 반례 1건, 직관·단원 글의 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할과 작은 상자 $R_\alpha$는 [[partition-of-a-box|상자의 분할]]의 것이다. $R$ 위의 함수의 합과 차, 유계, 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이고, 리만 적분가능과 $\int_R f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다. 부피가 $0$인 집합과 $\sigma(\mathbf{P}, E)$는 [[set-of-content-zero|부피가 0 인 집합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $\mathbb{R}$에는 보통 거리를 주고, 연속과 "$x$에서 연속"은 거리위상에 대한 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 제한은 [[adding-or-removing-an-element]]의 것이다. 아래에서 $n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고, $E$는 부피가 $0$인 $\mathbb{R}^n$의 부분집합이다. $E \subseteq R$일 필요는 없다.

1. (적분가능) $f : R \to \mathbb{R}$가 유계이고 $R - E$의 모든 점 $x$에서 연속이면, $f$는 리만 적분가능하다.
2. (부피가 $0$인 집합 밖에서 $0$인 함수) $h : R \to \mathbb{R}$가 유계이고 $R - E$의 모든 점 $x$에서 $h(x) = 0$이며, 실수 $\beta$가 $R$의 모든 점 $p$에서 $|h(p)| \le \beta$를 만족한다고 하자. 그러면 $R$의 모든 분할 $\mathbf{P}$에서
   $$
   \begin{aligned}
   &-\beta\,\sigma(\mathbf{P}, E \cap R) \\
   &\quad \le L(\mathbf{P}, h) \le 0 \le U(\mathbf{P}, h) \\
   &\quad \le \beta\,\sigma(\mathbf{P}, E \cap R)
   \end{aligned}
   $$
   이고, $h$는 리만 적분가능하며 $\int_R h = 0$이다.
3. (부피가 $0$인 집합 위에서만 바꾸기) $f : R \to \mathbb{R}$가 리만 적분가능하고 $g : R \to \mathbb{R}$가 유계이며, $R - E$의 모든 점 $x$에서 $f(x) = g(x)$이면, $g$는 리만 적분가능하고 $\int_R g = \int_R f$이다.
4. (제한이 연속인 경우) $f : R \to \mathbb{R}$가 유계이고 $R - E$로의 제한 $f|_{R - E}$가 연속이면, $f$는 리만 적분가능하다.
:::

:::english
Closed boxes in $\mathbb{R}^n$, nondegeneracy and the volume $\operatorname{vol}$, partitions of a box and subboxes $R_\alpha$, sums and differences of functions on $R$, boundedness, the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$, Riemann integrability and $\int_R f$, sets of content zero and $\sigma(\mathbf{P}, E)$ are as in the corresponding entries. $\mathbb{R}^n$ carries the euclidean metric, its subsets carry the subspace metric, $\mathbb{R}$ carries the standard metric, and continuity and "continuity at $x$" are those of maps between topological spaces for the metric topologies. Restrictions are as in the corresponding entry. Below, $n$ is a natural number, $R$ is a nondegenerate closed box in $\mathbb{R}^n$, and $E$ is a subset of $\mathbb{R}^n$ of content zero. $E \subseteq R$ is not required.

1. (Integrability) If $f : R \to \mathbb{R}$ is bounded and continuous at every point $x$ of $R - E$, then $f$ is Riemann integrable.
2. (Functions vanishing off a set of content zero) Let $h : R \to \mathbb{R}$ be bounded with $h(x) = 0$ for every point $x$ of $R - E$, and let a real number $\beta$ satisfy $|h(p)| \le \beta$ for every point $p$ of $R$. Then for every partition $\mathbf{P}$ of $R$
   $$
   \begin{aligned}
   &-\beta\,\sigma(\mathbf{P}, E \cap R) \\
   &\quad \le L(\mathbf{P}, h) \le 0 \le U(\mathbf{P}, h) \\
   &\quad \le \beta\,\sigma(\mathbf{P}, E \cap R),
   \end{aligned}
   $$
   and $h$ is Riemann integrable with $\int_R h = 0$.
3. (Changing values on a set of content zero) If $f : R \to \mathbb{R}$ is Riemann integrable, $g : R \to \mathbb{R}$ is bounded, and $f(x) = g(x)$ for every point $x$ of $R - E$, then $g$ is Riemann integrable and $\int_R g = \int_R f$.
4. (Continuous restriction) If $f : R \to \mathbb{R}$ is bounded and its restriction $f|_{R - E}$ to $R - E$ is continuous, then $f$ is Riemann integrable.
:::

## 직관

함수가 연속인 곳에서는 분할을 잘게 하면 작은 상자 위의 천장과 바닥이 가까워지고, 연속이 아닌 곳에서는 그렇지 않을 수 있습니다. 상합과 하합의 차는 작은 상자마다 "천장과 바닥의 차 × 부피"를 더한 것이므로, 연속이 아닌 점들에 닿는 작은 상자들의 부피를 다 더해 작게 만들 수 있으면 차 전체를 작게 할 수 있습니다. 모든 점에서 $|f| \le \beta$이면 그 작은 상자들에서 천장과 바닥의 차는 $2\beta$를 넘지 않기 때문입니다. 부피가 $0$인 집합이 바로 그렇게 할 수 있는 집합입니다.

증명은 이 생각을 두 갈래로 나눕니다. 부피가 $0$인 집합을 덮는 상자들을 조금 넓히고, 넓힌 상자들의 안쪽을 $R$에서 빼면 콤팩트 집합 $K_0$가 남습니다. $K_0$에는 연속이 아닌 점이 없으므로 그 위에서 함수는 고르게 연속이고, 메시가 작은 분할에서 $K_0$ 안의 작은 상자들은 천장과 바닥이 가깝습니다. $K_0$ 안에 들지 않는 작은 상자는 넓힌 상자에 닿으므로, 그 부피의 합은 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]로 누릅니다. 넓히는 까닭은 "$K_0$가 연속이 아닌 점을 품지 않으면서 닫혀 있도록" 하기 위해서입니다. 덮는 상자의 안쪽만 빼면 덮는 상자의 경계에 놓인 $E$의 점이 남을 수 있고, 덮는 상자 전체를 빼면 남는 집합이 닫혀 있지 않을 수 있습니다.

(2)와 (3)은 "함수를 유계인 채로 두는 한, 부피가 $0$인 집합 위의 값은 적분에 상관없다"는 말입니다. 비유하자면 바닥에 그은 선 위에 물감을 칠해도 바닥 전체의 물감 양은 늘지 않습니다. 비유가 맞는 곳은 선의 "넓이가 $0$"이라는 것이고, 수학에서는 그것이 유한 개의 상자로 덮어 부피의 합을 얼마든지 작게 할 수 있다는 정의입니다.

## 증명

:::idea
덮개를 넓힌 상자들의 안쪽을 $R$에서 뺀 콤팩트 집합 위에서는 함수가 고르게 연속이라 작은 상자 위의 진동이 작고, 넓힌 상자에 닿는 작은 상자들은 부피의 합이 작다. 상합과 하합의 차를 이 두 무리로 나누어 누른다. (2)는 모든 작은 상자가 $E$ 밖의 점을 가진다는 것으로 $L \le 0 \le U$를 얻고, (3)은 (2)와 선형성, (4)는 폐포로 (1)에 돌아간다.
:::

:::hint
(1): 덮개 $(B_j)_{j \in J}$와 작은 양수 $\eta$로 $K_0 = R - \bigcup_j \operatorname{Int} B_j^{+\eta}$를 두면 $E \cap K_0 = \emptyset$이고 $K_0$는 콤팩트이다. 메시가 $\eta$보다 작은 분할의 작은 상자는 $K_0$에 들거나 어떤 $B_j^{+\eta}$와 만난다.
:::

:::hint
(2): 비퇴화 작은 상자는 부피가 $0$인 집합에 포함되지 않으므로, 모든 작은 상자에 $h$의 값이 $0$인 점이 있다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "상자 분할 ($n$)"은 [[partition-of-a-box]], "덮는 상자 ($n$)"은 [[subboxes-and-covering-boxes]], "부피 0 ($n$)"은 [[set-of-content-zero]], "다르부 ($n$)"은 [[darboux-sums-on-a-box]], "적분 ($n$)"은 [[riemann-integral-on-a-box]], "메시 ($n$)"은 [[darboux-sums-and-mesh-on-a-box]], "합 ($n$)"은 [[sum-over-a-finite-set]], "순서 ($n$)"은 [[order-properties-of-reals]], "연속 ($n$)"은 [[continuity-in-metric-spaces]]의 번호이다. 부분공간 거리는 원래 거리를 제한한 것이므로 두 점 사이의 거리는 어느 공간에서 재든 같다([[metric-space-examples]]의 (3)).

**1의 증명.** 다르부 (1)의 (iv)에 의해 $R$의 모든 점 $p$에서 $|f(p)| \le \beta$인 실수 $\beta$가 있고, $\beta$를 $0$ 이상으로 잡을 수 있다. [[absolute-value]]의 (7)에 의해 $R$의 모든 점에서 $-\beta \le f(p) \le \beta$이므로, $R$의 공집합이 아닌 부분집합 $D$의 두 점 $p$, $q$에서 $f(p) - f(q) \le \beta - (-\beta) = 2\beta$이고(순서 (3)의 (iii), (2)의 (iii)) 다르부 (3)의 (ii)에서 (i)로 가면 $\sup f(D) - \inf f(D) \le 2\beta$이다. 특히 모든 분할의 모든 작은 상자에서 $M_\alpha - m_\alpha \le 2\beta$이다.

양수 $\varepsilon$이 주어졌다고 하자. 부피 0 의 정의에 의해 부피의 합이 $\theta_1 = \varepsilon/(6(\beta + 1))$보다 작은 $E$의 유한 상자 덮개 $(B_j)_{j \in J}$가 있다. $B_j$를 정하는 두 점을 $c^{(j)}$, $d^{(j)}$라 하고(상자 (1)), $D = \sum_{(j, k) \in J \times \{1, \dots, n\}} (d^{(j)}_k - c^{(j)}_k)$로 두면 모든 항이 $0$ 이상이므로 합 (5)의 (iii)과 (1)의 (iii)에 의해 $D$는 모든 $B_j$의 모든 변의 길이 이상이다. $|J|$는 $J$의 원소의 개수([[number-of-elements-is-unique]])이다.
$$
\begin{aligned}
\eta &= \min\Bigl\{\frac{1}{2},\ \frac{\varepsilon}{\kappa}\Bigr\}, \\
\kappa &= 24(\beta + 1)(|J| + 1) \\
&\qquad \cdot n\,(D + 2)^{n-1}
\end{aligned}
$$
으로 둔다. [[power-of-a-real-number]]의 (6)의 (i)에 의해 $0 < \kappa$이므로 $0 < \eta \le \tfrac{1}{2}$이다.

$U = \bigcup_{j \in J} \operatorname{Int} B_j^{+\eta}$, $K_0 = R - U$로 두자.

$E \cap K_0 = \emptyset$이다: $x \in E$이면 어떤 $j$에서 $x \in B_j$이고, 덮는 상자 (4)의 (ii)에 의해 $B_j \subseteq \operatorname{Int} B_j^{+\eta}$이므로 $x \in U$이다.

$K_0$는 콤팩트이다: 먼저 닫힌집합임을 [[open-set-in-metric-space]]의 (3)으로 보인다. $y \notin K_0$이면 $y \notin R$이거나 $y \in U$이다. $y \notin R$이면 상자 (3)에 의해 $R$가 닫힌집합이므로 $B(y, r) \cap R = \emptyset$인 $r > 0$이 있고, $K_0 \subseteq R$이므로 $B(y, r) \cap K_0 = \emptyset$이다. $y \in U$이면 어떤 $j$에서 $y \in \operatorname{Int} B_j^{+\eta}$이고, 상자 (5)에 의해 이 집합은 열린집합이므로 $B(y, r) \subseteq \operatorname{Int} B_j^{+\eta} \subseteq U$인 $r > 0$이 있어 $B(y, r) \cap K_0 = \emptyset$이다. 다음으로 상자 (3)에 의해 $R$는 콤팩트이고 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 유계이며, $K_0 \subseteq R$이므로 같은 항목의 (2)에 의해 $K_0$도 유계이다. 같은 항목의 (3)에 의해 $K_0$는 콤팩트이다.

제한 $f|_{K_0}$는 연속이다: $x \in K_0$라 하자. $x \in R - E$이므로 $f$는 $x$에서 연속이고, 연속 (1)의 (c)에 의해 모든 양수 $\varepsilon'$에 대하여 $d(x, y) < \delta'$인 $R$의 모든 점 $y$에서 $|f(x) - f(y)| < \varepsilon'$인 양수 $\delta'$이 있다. $K_0$의 점 $y$는 $R$의 점이고 $f|_{K_0}(y) = f(y)$이므로 같은 $\delta'$이 $f|_{K_0}$에 대하여 연속 (1)의 (c)를 만족한다. 따라서 $f|_{K_0}$는 $K_0$의 모든 점에서 연속이고, 연속 (2)에 의해 연속이다.

$\varepsilon_2 = \varepsilon/(3\operatorname{vol}(R))$로 두자(상자 (2)의 (ii)에 의해 $0 < \operatorname{vol}(R)$). $K_0 \ne \emptyset$이면 [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (5)를 $A = K_0$와 $\varepsilon_2$에 써서, $\operatorname{mesh} \mathbf{P} < \delta_0$이고 $R_\alpha \subseteq K_0$이면 $M_\alpha - m_\alpha \le \varepsilon_2$인 양수 $\delta_0$을 잡는다. $K_0 = \emptyset$이면 $\delta_0 = 1$로 둔다(공집합이 아닌 작은 상자는 $K_0$에 들지 않으므로 같은 성질이 빈 조건으로 성립한다). 메시 (5)의 (iii)에 의해 메시가 $\min\{\delta_0, \eta\}$보다 작은 $R$의 분할 $\mathbf{P}$가 있다. 메시 (1)에 의해 이 분할의 모든 $\Delta t_{k,i}$는 $\eta$ 이하이다.

$G_1 = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \subseteq K_0\}$, $G_2 = \Lambda(\mathbf{P}) - G_1$로 두자. 다르부 (5)와 합 (5)의 (ii)에 의해
$$
\begin{aligned}
&U(\mathbf{P}, f) - L(\mathbf{P}, f) \\
&\quad = \sum_{\alpha \in G_1} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha) \\
&\qquad + \sum_{\alpha \in G_2} (M_\alpha - m_\alpha) \operatorname{vol}(R_\alpha)
\end{aligned}
$$
이다. 첫째 합은 합 (4)의 (i), (ii), 합 (5)의 (iii), 상자 분할 (4)에 의해 $\varepsilon_2 \operatorname{vol}(R) = \varepsilon/3$ 이하이다.

둘째 합: $\alpha \in G_2$이면 $R_\alpha - K_0$의 점 $x$가 있고, $x \in R_\alpha \subseteq R$(상자 분할 (2))이므로 $x \in U$, 곧 어떤 $j$에서 $x \in \operatorname{Int} B_j^{+\eta} \subseteq B_j^{+\eta}$이다(상자 (5)). 따라서 $R_\alpha \cap B_j^{+\eta} \ne \emptyset$이다. 덮는 상자 (1)을 $\alpha$에서의 값이 $\operatorname{vol}(R_\alpha)$인 $\Lambda(\mathbf{P})$ 위의 함수(값이 양수, 상자 분할 (2)), $G = G_2$, $G_j = \{\alpha : R_\alpha \cap B_j^{+\eta} \ne \emptyset\}$에 쓰고, 덮는 상자 (3)의 (ii)를 $B_j^{+\eta}$와 $\mu = \eta$에, 덮는 상자 (4)의 (i)과 (iii)을 $2\eta \le 1$로 쓰면
$$
\begin{aligned}
&\sum_{\alpha \in G_2} \operatorname{vol}(R_\alpha) \\
&\quad \le \sum_{j \in J} \operatorname{vol}\bigl((B_j^{+\eta})^{+\eta}\bigr) \\
&\quad = \sum_{j \in J} \operatorname{vol}(B_j^{+2\eta}) \\
&\quad \le \sum_{j \in J} \operatorname{vol}(B_j) \\
&\qquad + 4\eta\,|J|\,n (D + 2)^{n-1}
\end{aligned}
$$
이다(마지막은 합 (4)의 (i), (iv)). $M_\alpha - m_\alpha \le 2\beta$이므로 둘째 합은 $2\beta$에 이 값을 곱한 것 이하이고, $\sum_j \operatorname{vol}(B_j) < \theta_1$, $\eta \le \varepsilon/\kappa$이므로
$$
\begin{aligned}
&2\beta \sum_{j \in J} \operatorname{vol}(B_j) \\
&\quad \le \frac{2\beta\,\varepsilon}{6(\beta + 1)} \le \frac{\varepsilon}{3}, \\
&8\beta\eta\,|J|\,n (D + 2)^{n-1} \\
&\quad \le \frac{8\beta\,|J|\,\varepsilon}{24(\beta + 1)(|J| + 1)} \\
&\quad \le \frac{\varepsilon}{3}
\end{aligned}
$$
이다($\beta \le \beta + 1$, $|J| \le |J| + 1$). 따라서 $U(\mathbf{P}, f) - L(\mathbf{P}, f) \le \varepsilon$이고, $\varepsilon$은 아무 양수였으므로 적분 (9)의 (ii)에 의해 $f$는 리만 적분가능하다.

**2의 증명.** $E' = E \cap R$로 두면 부피 0 (1)의 (i)에 의해 $E'$은 부피가 $0$이고 $E' \subseteq R$이며, $R - E' = R - E$이다. $\mathbf{P}$를 $R$의 분할이라 하자. $\alpha \in \Lambda(\mathbf{P})$이면 $R_\alpha$는 비퇴화 닫힌 상자이므로(상자 분할 (2)) 부피 0 (5)에 의해 $R_\alpha \not\subseteq E'$이고, $R_\alpha - E'$의 점 $y$는 $R - E$의 점이므로 $h(y) = 0$이다. 다르부 (4)에 의해 $m_\alpha \le 0 \le M_\alpha$이다. 또 다르부 (4)를 $m = -\beta$, $M = \beta$에 쓰면 $-\beta \le m_\alpha$이고 $M_\alpha \le \beta$이다. $R_\alpha \cap E' = \emptyset$이면 $R_\alpha$의 모든 점에서 $h = 0$이므로 다르부 (1)의 (ii)에 의해 $0 \le m_\alpha$, $M_\alpha \le 0$이고 $m_\alpha = M_\alpha = 0$이다(순서 (1)의 (ii)).

$G = \{\alpha \in \Lambda(\mathbf{P}) : R_\alpha \cap E' \ne \emptyset\}$로 두면 합 (5)의 (ii)에 의해 $U(\mathbf{P}, h) = \sum_{\alpha \in G} M_\alpha \operatorname{vol}(R_\alpha)$이고, 각 항은 $0$ 이상 $\beta \operatorname{vol}(R_\alpha)$ 이하이므로 합 (4)의 (i), (ii)에 의해 $0 \le U(\mathbf{P}, h) \le \beta\,\sigma(\mathbf{P}, E')$이다. 같은 방식으로 $-\beta\,\sigma(\mathbf{P}, E') \le L(\mathbf{P}, h) \le 0$이다. 이것이 주장의 부등식이다.

양수 $\varepsilon$이 주어지면 부피 0 (4)의 (iv)에 의해 $\sigma(\mathbf{P}, E') < \varepsilon/(2\beta + 1)$인 분할 $\mathbf{P}$가 있다(앞 문단에 의해 $0 \le \beta$). 그 분할에서 $L(\mathbf{P}, h) \le 0 \le U(\mathbf{P}, h)$이고 $U(\mathbf{P}, h) - L(\mathbf{P}, h) \le 2\beta\,\sigma(\mathbf{P}, E') \le \varepsilon$이다. 적분 (10)을 $r = 0$에 쓰면 $h$는 리만 적분가능하고 $\int_R h = 0$이다.

**3의 증명.** 적분가능한 $f$는 유계이므로 다르부 (2)에 의해 $h = g - f$는 유계이고, $R - E$의 모든 점에서 $h = 0$이다. (2)에 의해 $h$는 적분가능하고 $\int_R h = 0$이다. $g = f + h$이므로 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $g$는 적분가능하고 $\int_R g = \int_R f + \int_R h = \int_R f$이다.

**4의 증명.** 부피 0 (3)의 (ii)에 의해 폐포 $\overline{E}$는 부피가 $0$이다. $R - \overline{E}$의 모든 점에서 $f$가 연속임을 보이면 (1)을 $\overline{E}$에 써서 결론을 얻는다. $x \in R - \overline{E}$라 하자. [[interior-and-closure]]의 (1)에 의해 $\overline{E}$는 닫힌집합이고 [[closed-set]]의 (6)에 의해 $\mathbb{R}^n$에서 닫힌집합이므로, [[open-set-in-metric-space]]의 (3)에 의해 $B(x, r) \cap \overline{E} = \emptyset$인 $r > 0$이 있다. $E \subseteq \overline{E}$이므로 $x \in R - E$이고, $f|_{R - E}$가 $x$에서 연속이므로 연속 (1)의 (c)에 의해 양수 $\varepsilon$마다, $d(x, y) < \delta_1$인 $R - E$의 모든 점 $y$에서 $|f(x) - f(y)| < \varepsilon$인 양수 $\delta_1$이 있다. $\delta = \min\{r, \delta_1\}$로 두면, $d(x, y) < \delta$인 $R$의 점 $y$는 $B(x, r)$에 들어 $\overline{E}$에 들지 않으므로 $R - E$의 점이고, $|f(x) - f(y)| < \varepsilon$이다. 연속 (1)의 (c)에 의해 $f$는 $x$에서 연속이다. $\blacksquare$
:::

## 예시와 반례

:::example[첫째 좌표로 나뉘는 계단 함수]
$\mathbb{R}^2$에서 $(0, 0)$과 $(2, 1)$이 정하는 상자 $R$ 위의 함수 $f$를 $p_1 \le 1$이면 $f(p) = 1$, $p_1 > 1$이면 $f(p) = 0$으로 정합시다. $E$를 $(1, 0)$과 $(1, 1)$이 정하는 퇴화 상자라 하면, [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 $E$는 부피가 $0$입니다.

$p \in R - E$이면 $p_1 \ne 1$입니다. $p_1 < 1$이면 $r = 1 - p_1 > 0$으로 두고, $\lVert y - p \rVert < r$인 $R$의 점 $y$는 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 $|y_1 - p_1| < r$, 곧 $y_1 < 1$이므로 $f(y) = 1 = f(p)$입니다. $p_1 > 1$이면 $r = p_1 - 1$로 같은 방식으로 $f(y) = 0 = f(p)$입니다. [[continuity-in-metric-spaces]]의 (1)의 (c)에 의해 $f$는 $R - E$의 모든 점에서 연속이고, 값이 $0$과 $1$뿐이라 유계이므로 (1)에 의해 적분가능합니다.

값을 구해 봅시다. $0 < s < 1$에 대하여 첫째 축을 점 $0, 1, 1 + s, 2$로, 둘째 축을 점 $0, 1$로 나눈 분할에서, 작은 상자 셋의 부피는 $1$, $s$, $1 - s$이고 그 위의 $(m_\alpha, M_\alpha)$는 차례로 $(1, 1)$, $(0, 1)$, $(0, 0)$입니다(가운데 상자에는 $p_1 = 1$인 점과 $p_1 > 1$인 점이 다 있습니다). 하합은 $1$, 상합은 $1 + s$이므로 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (2)에 의해 $0 < s < 1$인 모든 $s$에서 $1 \le \int_R f \le 1 + s$입니다. 그러면 $\int_R f - 1$은 $1$보다 작은 모든 양수 이하이고 ($s = \tfrac{1}{2}$로) $1$ 이상인 양수보다도 작으므로, [[order-properties-of-reals]]의 (9)에 의해 $\int_R f = 1$입니다.
:::

:::counterexample[유리수 점에서만 1 인 함수]
$R = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$, $E = \{qe_1 : q \text{는 유리수},\ 0 \le q \le 1\}$로 두고, $f(te_1)$을 $t$가 유리수이면 $1$, 무리수이면 $0$으로 정합시다. 제한 $f|_{R - E}$는 값이 늘 $0$인 상수함수이므로 연속이고([[continuous-map]]의 (2)), $f$는 유계입니다. 그런데 $g(t) = f(te_1)$은 $[0, 1]$ 위의 [[dirichlet-function|디리클레 함수]]이고 그 (4)에 의해 적분가능하지 않으므로, [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)에 의해 $f$도 적분가능하지 않습니다.

(4)의 결론이 깨졌으므로 (4)의 가정 가운데 깨진 것은 "$E$가 부피가 $0$"이라는 것뿐입니다. 곧 이 $E$는 부피가 $0$이 아닙니다. 제한이 연속이라는 것만으로는 모자라고, 연속이 아닐 수 있는 점들의 집합이 작아야 합니다.
:::

## 확인 질문

:::check[$(0, 0)$과 $(1, 1)$이 정하는 상자에서 네 변 위에서는 $1$, 나머지에서는 $0$인 함수의 적분은 무엇인가?]
$0$입니다. 네 변은 각각 퇴화 닫힌 상자이므로 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 (2)의 (ii)에 의해 그 합집합 $E$는 부피가 $0$이고, 함수는 $R - E$에서 $0$이며 절댓값이 $1$ 이하입니다. (2)에 의해 적분가능하고 적분은 $0$입니다.
:::

:::check[모든 점에서 $3$이고 세 점에서만 $-5$인 함수의 적분은 무엇인가?]
상자 $R$ 위에서 값이 $3$인 상수함수 $f$는 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 적분가능하고 $\int_R f = 3\operatorname{vol}(R)$입니다. 세 점의 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iii)에 의해 부피가 $0$이고, 바꾼 함수 $g$는 값이 $3$과 $-5$뿐이라 유계이며 세 점 밖에서 $f$와 같습니다. (3)에 의해 $\int_R g = 3\operatorname{vol}(R)$입니다.
:::
