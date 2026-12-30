---
title: "하우스도르프 측도: 길이·부피와의 비교"
title_en: Hausdorff Measure Compared with Length and Volume
aliases: [구간의 1차원 하우스도르프 측도, 상자의 하우스도르프 측도, Hausdorff measure of intervals, Hausdorff measure and Lebesgue measure]
kind: theorem
field: measure-theory
msc: ["28A78", "28A75"]
level: undergrad
summary: "직선의 구간에서 1차원 하우스도르프 측도는 길이와 같다. n차원 상자에서 n차원 하우스도르프 측도는 부피 이상이고 부피의 상수배 이하이므로 상자와 내부가 있는 집합의 차원은 n 이다. 콤팩트 집합에서는 부피가 0 이라는 것과 n차원 하우스도르프 측도가 0 이라는 것이 같다."
requires: [well-ordering-principle, archimedean-property, order-properties-of-reals, upper-bound-and-supremum, interval, geometric-series, finite-product-of-reals, power-of-a-real-number, square-root-exists, real-power, metric-space, open-ball, interior-and-closure, compact-space, compact-metric-closed-and-bounded, diameter, euclidean-metric-on-rn, heine-borel-in-rn, rn-identifications-and-concatenation, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, set-of-content-zero, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, countable-additivity-of-length, null-set-of-reals, null-set-in-rn, null-sets-and-content-zero, hausdorff-measure, hausdorff-measure-of-unions, hausdorff-measure-of-compact-sets, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps]
proof: full
sources:
  - ref: nechba-hausdorff-measure-introduction
    loc: "3.2절 Proposition 4 ii)와 그 증명 (p.18–19)"
    checked: original
    note: "출처는 직선 위에서 H^1 이 르베그 측도라고 하고, 평행이동 불변성에 기대어 H^1([0, 1]) = 1 만 보인다. (1)의 위쪽 부등식은 출처와 같이 구간을 k 등분하는 것이다. 아래쪽 부등식에서 출처는 덮는 집합을 열린구간으로 보아도 된다고 하고, 이 항목은 각 집합을 상한과 하한을 조금 벌린 열린구간에 넣어 길이의 가산 가법성 항목의 (1)을 쓴다. (2)–(5)는 이 사이트의 부피와 영집합의 정의로 썼다."
  - ref: semmes-hausdorff-measure
    loc: "5절 (5.3)–(5.8) (p.6–7), 8절 (8.11) (p.10), 9절 (9.1)–(9.4) (p.10), 11절 (p.13), 15절 마지막 문장 (p.16)"
    checked: original
    note: "출처 (5.5)는 유한 덮개로 정한 함량에서 구간의 값이 b - a 임을 적고, 11절은 직선 위에서 H^1 이 르베그 외측도와 같다고 적는다. 15절은 길이가 양수인 구간의 차원이 1 이고 ℝⁿ 의 공이나 정육면체의 차원이 n 이라고 증명 없이 적는다. (1)과 (5)가 그 문장들에 해당한다. 9절은 측도가 지름의 거듭제곱의 상수배 이하이면 그 측도로 함량을 아래에서 누를 수 있다는 것을 적고 르베그 측도를 예로 든다. (3)의 왼쪽 부등식은 르베그 측도 대신 상자의 부피로 같은 일을 한다. 반례 '콤팩트라는 가정을 뺀 부피의 판정'의 집합은 (8.11)의 구간의 유리수 전체이다."
  - ref: michelucci-hausdorff-examples
    loc: "Lemma 2.4 (p.4), 3.2절 (p.7–8)"
    checked: original
    note: "출처는 정사각형을 작은 정사각형으로 나누어 차원이 2 이하임을, 넓이를 질량으로 하는 질량 분포 원리로 2 이상임을 보인다. (3)의 위쪽 부등식은 앞의 계산을 상자로 넓힌 것이고, 아래쪽 부등식은 덮는 집합을 닫힌 상자에 넣어 유한 덮개의 부피로 얻는다. Lemma 2.4 는 ℝⁿ 의 공집합이 아닌 열린집합의 차원이 n 이라는 것으로 (5)에 들어 있고, 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
구간의 기호는 [[interval]]의 것이고, $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다($n$은 자연수). $\mathscr{H}^s_\delta$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고, 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. 닫힌 상자, 비퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이며, $\mathbb{R}$의 부분집합의 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다. 내부 $\operatorname{Int}$는 [[interior-and-closure]]의 것이고 콤팩트 부분집합은 [[compact-space]]의 것이다. $\delta$는 양의 실수이다.

1. (구간의 길이) $a < b$인 실수 $a$, $b$에 대하여 $\mathscr{H}^1_\delta([a, b]) = b - a$이다. $I$가 $(a, b)$, $[a, b)$, $(a, b]$, $[a, b]$ 가운데 하나이면 $\mathscr{H}^1(I) = b - a$이고 $\dim_{\mathrm H} I = 1$이다. 또 $\mathscr{H}^1(\mathbb{R}) = \infty$이고 $\dim_{\mathrm H} \mathbb{R} = 1$이다.
2. ($\mathbb{R}$의 영집합) $A \subseteq \mathbb{R}$가 영집합이면 $\mathscr{H}^1(A) = 0$이다. $A$가 $\mathbb{R}$의 콤팩트 부분집합이면, $A$가 영집합인 것은 정확히 $\mathscr{H}^1(A) = 0$일 때이다.
3. (상자의 부피) $R \subseteq \mathbb{R}^n$이 비퇴화 닫힌 상자라 하자.
   - (i) $\operatorname{vol}(R) \le \mathscr{H}^n_\delta(R) \le (\sqrt{n})^n \operatorname{vol}(R)$이다.
   - (ii) $\operatorname{vol}(R) \le \mathscr{H}^n(R) \le (\sqrt{n})^n \operatorname{vol}(R)$이고 $\dim_{\mathrm H} R = n$이다.
   - (iii) $E \subseteq \mathbb{R}^n$이 유계이면 $\mathscr{H}^n(E) < \infty$이다.
4. (부피가 $0$인 집합) $E \subseteq \mathbb{R}^n$이 부피가 $0$이면 $\mathscr{H}^n(E) = 0$이다. $E$가 $\mathbb{R}^n$의 콤팩트 부분집합이면, $E$가 부피가 $0$인 것은 정확히 $\mathscr{H}^n(E) = 0$일 때이다.
5. (내부가 있는 집합) $E \subseteq \mathbb{R}^n$이고 $\operatorname{Int} E \ne \emptyset$이면 $0 < \mathscr{H}^n(E)$이고 $\dim_{\mathrm H} E = n$이다. 특히 $\dim_{\mathrm H} \mathbb{R}^n = n$이다.
:::

:::english
The notation for intervals is as in the entry on intervals; we give $\mathbb{R}$ the standard metric and $\mathbb{R}^n$ the Euclidean metric ($n$ a natural number). The quantities $\mathscr{H}^s_\delta$ and the Hausdorff measure $\mathscr{H}^s$ are as in the entry on Hausdorff measure, and the Hausdorff dimension $\dim_{\mathrm H}$ is as in its own entry. Closed boxes, nondegeneracy and the volume $\operatorname{vol}$ are as in the entry on closed boxes in $\mathbb{R}^n$, sets of content zero are as in the entry on them, and null sets among subsets of $\mathbb{R}$ are as in the entry on null sets of reals. The interior $\operatorname{Int}$ is as in the entry on interior and closure, and compact subsets are as in the entry on compact spaces. The number $\delta$ is real and positive.

1. (Length of intervals) For real numbers $a < b$ we have $\mathscr{H}^1_\delta([a, b]) = b - a$. If $I$ is one of $(a, b)$, $[a, b)$, $(a, b]$, $[a, b]$, then $\mathscr{H}^1(I) = b - a$ and $\dim_{\mathrm H} I = 1$. Moreover $\mathscr{H}^1(\mathbb{R}) = \infty$ and $\dim_{\mathrm H} \mathbb{R} = 1$.
2. (Null sets of $\mathbb{R}$) If $A \subseteq \mathbb{R}$ is a null set, then $\mathscr{H}^1(A) = 0$. If $A$ is a compact subset of $\mathbb{R}$, then $A$ is a null set exactly when $\mathscr{H}^1(A) = 0$.
3. (Volume of boxes) Let $R \subseteq \mathbb{R}^n$ be a nondegenerate closed box.
   - (i) $\operatorname{vol}(R) \le \mathscr{H}^n_\delta(R) \le (\sqrt{n})^n \operatorname{vol}(R)$.
   - (ii) $\operatorname{vol}(R) \le \mathscr{H}^n(R) \le (\sqrt{n})^n \operatorname{vol}(R)$ and $\dim_{\mathrm H} R = n$.
   - (iii) If $E \subseteq \mathbb{R}^n$ is bounded, then $\mathscr{H}^n(E) < \infty$.
4. (Sets of content zero) If $E \subseteq \mathbb{R}^n$ has content zero, then $\mathscr{H}^n(E) = 0$. If $E$ is a compact subset of $\mathbb{R}^n$, then $E$ has content zero exactly when $\mathscr{H}^n(E) = 0$.
5. (Sets with interior) If $E \subseteq \mathbb{R}^n$ and $\operatorname{Int} E \ne \emptyset$, then $0 < \mathscr{H}^n(E)$ and $\dim_{\mathrm H} E = n$. In particular, $\dim_{\mathrm H} \mathbb{R}^n = n$.
:::

## 직관

새로 정한 차원이 믿을 만하려면, 이미 아는 집합에서 아는 답을 내야 합니다. 이 정리는 구간의 차원이 $1$이고 $n$차원 상자의 차원이 $n$이라는 것을 확인합니다.

구간에서는 값까지 맞습니다. 직선의 유계인 집합은 하한과 상한 사이에 들어가고 그 사이의 길이가 지름과 같으므로, 덮는 데 쓴 지름의 합은 결국 구간들의 길이의 합이고, 길이 $b - a$인 구간을 길이의 합이 그보다 작은 구간들로 덮을 수는 없습니다.

상자에서는 모양의 차이 때문에 상수가 끼어듭니다. 지름이 $d$인 집합은 변의 길이가 $d$ 이하인 상자에 들어가므로 그것이 덮는 부피는 $d^n$ 이하입니다. 그래서 지름의 $n$제곱의 합은 부피보다 작아질 수 없습니다. 거꾸로 변의 길이가 $h$인 정육면체는 부피가 $h^n$인데 지름은 $h$가 아니라 $\sqrt{n}\,h$까지 되므로, 정육면체로 덮으면 부피의 $(\sqrt{n})^n$배까지 듭니다. 두 부등식 사이의 어느 값인지는 이 정리가 말하지 않습니다. 차원을 정하는 데에는 $0$보다 크고 $\infty$보다 작다는 것만 있으면 됩니다.

부피가 $0$인 콤팩트 집합과 $\mathscr{H}^n$이 $0$인 콤팩트 집합이 같다는 (4)도, 상수배만큼의 차이는 $0$인지를 따질 때 드러나지 않는다는 것입니다.

## 증명

:::idea
위에서 누를 때는 작은 구간이나 정육면체로 덮는다. 아래에서 받칠 때는 덮는 집합을 하나하나 구간이나 닫힌 상자에 넣고, 길이나 부피에 대해 이미 아는 덮개 부등식을 쓴다.
:::

:::hint
공집합이 아니고 유계인 $V \subseteq \mathbb{R}^n$의 $k$번째 성분 전체의 집합의 상한과 하한의 차는 $\operatorname{diam} V$ 이하이다.
:::

:::hint
(3)의 위쪽 부등식에서 $R$를 $m$등분하면 작은 상자가 정육면체가 아닐 수 있어 지름의 $n$제곱을 부피로 누르지 못한다. $R$를 조금 키워 변의 길이가 모두 $h$의 정수배인 상자에 넣는다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "콤팩트 (n)"은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "상자 (n)"은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 번호, "분할 (n)"은 [[partition-of-a-box|상자의 분할]]의 번호이다. 자연수 $p$와 공집합이 아닌 유계 집합 $U$에서 $\operatorname{dm}_p(U) = (\operatorname{diam} U)^p$이다($\operatorname{diam} U = 0$이면 양쪽이 $0$이고, 양수이면 [[real-power]]의 (1)에 의한다).

**(1).** 자연수 $m$을 $(b - a)/m \le \delta$가 되게 잡고 $[a, b]$를 길이 $(b - a)/m$인 닫힌구간 $m$개로 덮으면 지름값의 합이 $b - a$이므로 $\mathscr{H}^1_\delta([a, b]) \le b - a$이다. 거꾸로 $(U_i)$를 $[a, b]$의 $\delta$-덮개열, $\varepsilon$을 양의 실수라 하자. $U_i \ne \emptyset$이면
$$
\begin{gathered}
\alpha_i = \inf U_i - \varepsilon(1/2)^{i+1}, \\
\beta_i = \sup U_i + \varepsilon(1/2)^{i+1}
\end{gathered}
$$
로, $U_i = \emptyset$이면 $\alpha_i = 0$, $\beta_i = \varepsilon(1/2)^i$으로 둔다. $U_i \ne \emptyset$일 때 모든 $x, y \in U_i$에서 $x \le y + \operatorname{diam} U_i$이므로 $\sup U_i - \inf U_i \le \operatorname{diam} U_i$이다. 따라서 모든 $i$에서 $\alpha_i < \beta_i$이고 $U_i \subseteq (\alpha_i, \beta_i)$이며 $\beta_i - \alpha_i \le \operatorname{dm}_1(U_i) + \varepsilon(1/2)^i$이다. [[countable-additivity-of-length]]의 (1)과 [[geometric-series]]의 2에 의해
$$
\begin{aligned}
b - a &\le \sum_{i=1}^{\infty} (\beta_i - \alpha_i) \\
&\le \sum_{i=1}^{\infty} \operatorname{dm}_1(U_i) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$과 덮개열이 임의이므로 $b - a \le \mathscr{H}^1_\delta([a, b])$이다.

모든 $\delta$에서 같은 값이므로 $\mathscr{H}^1([a, b]) = b - a$이다. $I \subseteq [a, b] \subseteq I \cup \{a, b\}$이고 유한집합의 $\mathscr{H}^1$은 $0$이므로([[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (3)), 측도 (3)과 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (1)에 의해 $\mathscr{H}^1(I) = b - a$이다. 이것은 양의 실수이므로 차원 (2)의 (i)에 의해 $\dim_{\mathrm H} I = 1$이다. 모든 자연수 $j$에서 $j = \mathscr{H}^1([0, j]) \le \mathscr{H}^1(\mathbb{R})$이므로 $\mathscr{H}^1(\mathbb{R}) = \infty$이고, 차원 (2)의 (iii)과 (3)의 (ii)에 의해 $\dim_{\mathrm H} \mathbb{R} = 1$이다.

**(3).** $R$가 $a$와 $b$가 정하는 비퇴화 닫힌 상자라 하자.

(i)의 왼쪽. $\delta$-덮개열 $(U_i)$와 양의 실수 $\varepsilon$에 대하여 콤팩트 (2)의 (i)로 $\sum_{i=1}^{N} \operatorname{dm}_n(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_n(U_i) + \varepsilon$인 $R$의 열린 유한 $2\delta$-덮개 $V_1, \dots, V_N$을 잡는다($R$는 상자 (3)에 의해 콤팩트이다). $V_i \ne \emptyset$이면 $k$마다 $V_i$의 점의 $k$번째 성분 전체의 집합은 유계이고, [[euclidean-metric-on-rn]]의 (3)의 (i)에 의해 그 상한과 하한의 차는 $\operatorname{diam} V_i$ 이하이다. $k$에서의 값이 이 하한인 점과 상한인 점이 정하는 닫힌 상자를 $B_i$라 하면 $V_i \subseteq B_i$이고, 상자 (2)의 (i)에 의해 $\operatorname{vol}(B_i) \le (\operatorname{diam} V_i)^n = \operatorname{dm}_n(V_i)$이다. $V_i \ne \emptyset$인 $i \le N$에 대한 $B_i$들은 $R$를 덮는 닫힌 상자의 유한족이므로 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 (5)에 의해
$$
\begin{aligned}
\operatorname{vol}(R) &\le \sum_{i=1}^{N} \operatorname{dm}_n(V_i) \\
&\le \sum_{i=1}^{\infty} \operatorname{dm}_n(U_i) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$과 덮개열이 임의이므로 $\operatorname{vol}(R) \le \mathscr{H}^n_\delta(R)$이다.

(i)의 오른쪽. $h$를 $\sqrt{n}\,h \le \delta$이고 $h \le 2$인 양의 실수라 하자. $k$마다 $b_k - a_k \le Nh$인 자연수 $N$이 있고([[archimedean-property]]), 그 가운데 가장 작은 것을 $N_k$라 하면 $N_k h < b_k - a_k + h$이다. $R'$을 $k$에서의 값이 $a_k$인 점과 $a_k + N_k h$인 점이 정하는 닫힌 상자라 하면 $R \subseteq R'$이고, $k$마다 $[a_k, a_k + N_k h]$의 $N_k$등분 균등 분할로 이루어진 $R'$의 분할의 작은 상자는 변의 길이가 모두 $h$이다. 이 작은 상자들은 유한 개이고 $R'$을 덮으며 부피가 저마다 $h^n$이고 부피의 합이 $\operatorname{vol}(R')$이다(분할 (1)의 (iv), (2), (3), (4)). 상자 (4)에 의해 그 지름은 $\sqrt{n}\,h$ 이하이므로 지름값은 $(\sqrt{n})^n h^n$ 이하이다. 따라서 $\mathscr{H}^n_\delta(R) \le (\sqrt{n})^n \operatorname{vol}(R')$이다. $R'$의 변의 길이는 $R$를 $h/2$만큼 넓힌 상자의 변의 길이 이하이므로, $D$를 $R$의 변의 길이의 최댓값이라 하면 상자 (2)의 (i)과 [[subboxes-and-covering-boxes|작은 상자와 덮는 상자]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{vol}(R') &\le \operatorname{vol}(R^{+h/2}) \\
&\le \operatorname{vol}(R) + h\,n(D + 2)^{n-1}
\end{aligned}
$$
이다. $h$는 얼마든지 작게 잡을 수 있으므로 $\mathscr{H}^n_\delta(R) \le (\sqrt{n})^n \operatorname{vol}(R)$이다.

(ii) (i)에서 $\delta$에 대한 상한을 잡으면 부등식이 나온다. $0 < \operatorname{vol}(R)$이므로(상자 (2)의 (ii)) $\mathscr{H}^n(R)$는 양의 실수이고, 차원 (2)의 (i)에 의해 $\dim_{\mathrm H} R = n$이다.

(iii) $E$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 비퇴화 닫힌 상자에 포함되므로 (ii)와 측도 (3)에 의한다.

**(4).** $E$가 부피가 $0$이라 하자. [[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (i)에 의해, 실수 $r > 0$이 있어 $E$는 모든 변의 길이가 $2r$인 비퇴화 닫힌 상자 $Q$에 포함된다. $\varepsilon$이 양의 실수이면 같은 항목의 (4)의 (iii)에 의해, $Q$의 $m$등분 균등 분할의 작은 상자 가운데 $E$와 만나는 것들의 부피의 합이 $\varepsilon$보다 작은 자연수 $m$이 있다. 이 상자들은 유한 개이고 $E$를 덮으며, 변의 길이가 모두 $h = 2r/m$이므로 지름값이 부피 $h^n$의 $(\sqrt{n})^n$배 이하이다. 그 합은 $(\sqrt{n})^n \varepsilon$보다 작다. $\varepsilon$이 임의이므로 측도 (7)에 의해 $\mathscr{H}^n(E) = 0$이다.

거꾸로 $E$가 콤팩트이고 $\mathscr{H}^n(E) = 0$이면, 콤팩트 (2)의 (iii)에 의해 양의 실수 $\varepsilon$마다 $E$를 덮고 지름값의 합이 $\varepsilon$보다 작은 유한 개의 유계 집합 $V_1, \dots, V_N$이 있다. (3)에서처럼 공집합이 아닌 $V_i$를 부피가 $\operatorname{dm}_n(V_i)$ 이하인 닫힌 상자 $B_i$에 넣으면, 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개가 된다. 따라서 $E$는 부피가 $0$이다.

**(2).** $A$가 영집합이고 $\varepsilon$이 양의 실수이면 [[null-set-of-reals|ℝ 의 영집합]]의 (1)의 (ii)에 의해 $A$를 덮고 길이의 합이 $\varepsilon$보다 작은 열린구간열이 있다. 열린구간의 지름값 $\operatorname{dm}_1$은 그 길이이므로([[diameter]]의 (7)) 측도 (7)에 의해 $\mathscr{H}^1(A) = 0$이다. 거꾸로 $A$가 콤팩트이고 $\mathscr{H}^1(A) = 0$이라 하자. $A^{*} = \{te_1 : t \in A\} \subseteq \mathbb{R}^1$로 두면 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)와 (1)의 (iv)에 의해 $A^{*}$는 콤팩트이고, [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (5)의 (iii)에 의해 $\mathscr{H}^1(A^{*}) = 0$이다. (4)에 의해 $A^{*}$는 부피가 $0$이고, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)에 의해 $\mathbb{R}^1$의 영집합이며, [[null-set-in-rn|ℝⁿ 의 영집합]]의 (7)의 (iv)에 의해 $A$는 영집합이다.

**(5).** $B(x, r) \subseteq E$인 점 $x$와 양의 실수 $r$이 있다. $k$에서의 값이 $x_k - \frac{r}{2n}$인 점과 $x_k + \frac{r}{2n}$인 점이 정하는 비퇴화 닫힌 상자를 $R$라 하면, [[euclidean-metric-on-rn]]의 (3)의 (iii)에 의해 $R$의 점과 $x$의 거리는 $r/2$ 이하이므로 $R \subseteq E$이다. (3)의 (ii)와 측도 (3)에 의해 $0 < \mathscr{H}^n(R) \le \mathscr{H}^n(E)$이고, 차원 (2)의 (iii)과 (3)의 (ii)에 의해 $\dim_{\mathrm H} E = n$이다.
:::

## 예시와 반례

:::example[단위 정사각형의 두 부등식]
$n = 2$이고 $R$가 넓이 $1$인 정사각형이면 (3)은 $1 \le \mathscr{H}^2(R) \le 2$라고 말합니다. 오른쪽의 $2$는 변의 길이가 $1/m$인 정사각형 $m^2$개로 덮어 얻습니다. 하나의 지름이 $\sqrt{2}/m$이므로 지름의 제곱의 합은 $m^2 \cdot 2/m^2 = 2$입니다.
:::

:::example[평면 속의 선분]
$\mathbb{R}^2$의 선분 $S = \{(t, 0) : 0 \le t \le 1\}$은 $[0, 1]$에서 거리를 보존하는 함수의 상이므로 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)와 (1)에 의해 $\mathscr{H}^1(S) = 1$입니다. 따라서 $\dim_{\mathrm H} S = 1$이고 $\mathscr{H}^2(S) = 0$입니다. $S$는 넓이가 $0$인 닫힌 상자이므로 이것은 (4)와도 맞습니다. 차원은 집합이 놓인 공간이 아니라 집합 자신의 것입니다.
:::

:::counterexample[콤팩트라는 가정을 뺀 부피의 판정]
(4)의 둘째 문장에서 콤팩트를 빼면 거짓입니다. $E = \mathbb{Q} \cap [0, 1]$을 $\mathbb{R}^1$로 옮긴 집합은 가산이므로 $\mathscr{H}^1$이 $0$입니다([[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (3)). 그런데 이 집합의 폐포는 비퇴화 닫힌 상자이고, 부피가 $0$인 집합의 폐포는 부피가 $0$이므로([[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (ii)) 이 집합은 부피가 $0$이 아닙니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (3)의 두 부등식은 무엇이 되는가?]
$(\sqrt{1})^1 = 1$이므로 $\operatorname{vol}(R) \le \mathscr{H}^1(R) \le \operatorname{vol}(R)$, 곧 등호가 됩니다. $\mathbb{R}^1$의 비퇴화 닫힌 상자는 닫힌구간을 옮긴 것이고 부피는 길이이므로 (1)과 같은 말입니다.
:::

:::check[$E \subseteq \mathbb{R}^2$가 원판 $B(0, 1)$에서 유한 개의 점을 뺀 집합이면 $\dim_{\mathrm H} E$는 얼마인가?]
$2$입니다. 유한집합은 닫힌집합이므로 $E$는 공집합이 아닌 열린집합이고, 내부가 공집합이 아니므로 (5)를 쓸 수 있습니다.
:::
