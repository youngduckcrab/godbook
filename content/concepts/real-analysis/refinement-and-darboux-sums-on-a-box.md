---
title: 세분과 상자 위의 다르부 합
title_en: Refinement and Darboux Sums on a Box
aliases: [상자 위의 세분과 다르부 합, 세분하면 하합은 커지고 상합은 작아진다, refinement and Darboux sums on a box]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: ℝⁿ 의 비퇴화 닫힌 상자 위의 유계함수에 대해, 분할을 세분하면 작은 상자마다의 하한은 커지고 상한은 작아지며, 하합은 커지고 상합은 작아진다는 것, 아무 두 분할에서 한쪽의 하합이 다른 쪽의 상합 이하라는 것, 상합과 하합의 차가 세분에서 줄어든다는 것을 증명한다.
requires: [rn-identifications-and-concatenation, real-order-axioms, order-properties-of-reals, real-number-arithmetic, sum-over-a-finite-set, closed-box-in-rn, partition-of-a-box, refinement-of-a-box-partition, darboux-sums-on-a-box]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.1.2 소절, Proposition 10.1.5 와 그 증명, Proposition 10.1.6 의 증명 (p.93–95)"
    checked: original
    note: "출처 Proposition 10.1.5(p.93)는 세분 P̃ 에서 L(P, f) ≤ L(P̃, f), U(P̃, f) ≤ U(P, f) 를 진술하고, 증명(p.93–94)은 R̃_j ⊂ R_k 인 j 전체의 집합 I_k 로 Σ_k m_k V(R_k) = Σ_k Σ_{j∈I_k} m_k V(R̃_j) ≤ Σ_k Σ_{j∈I_k} m̃_j V(R̃_j) = Σ_j m̃_j V(R̃_j) 를 적는다. 이 항목의 (1)이 그것이고 증명도 같은 길이다. 출처의 I_k 와 그 두 등식, 마지막 등식에 필요한 '세분의 작은 직사각형이 정확히 하나의 I_k 에 든다'는 것은 이 항목에서 상자의 분할의 세분 항목의 (4), (5)로 인용한다. 출처 Proposition 10.1.6 의 증명(p.94–95)은 두 분할 P, Q 의 공통 세분 P̃ 로 L(P, f) ≤ L(P̃, f) ≤ U(P̃, f) ≤ U(Q, f) 를 얻는다. 이 항목의 (2)와 같고 증명도 같다. (3)과 같은 꼴의 부등식을 출처 Proposition 10.1.12 의 증명(p.96)이 공통 세분 P̃ 에서 U(P̃, f) − L(P̃, f) ≤ U(P, f) − L(Q, f) 로 쓴다."
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, Lemma 7.1.6, trench_real_analysis.tex:31775–31797; Theorem 7.1.7, trench_real_analysis.tex:31900–31915; 7.1절 연습문제 8, trench_real_analysis.tex:32838–32839"
    checked: original
    note: "Trench 의 Theorem 7.1.7 은 직사각형 위의 유계함수의 하적분이 상적분 이하라는 것이고, 증명은 연습문제 7.1.8 로 두고 3.2절의 Theorem 3.2.2 의 증명을 보라고 적는다. 그 앞 문단(줄 31900–31902)은 이 정리들이 Lemma 7.1.6 에서 나온다고 적는다. 이 항목의 (2)가 그 정리의 핵심 부등식이다. Lemma 7.1.6(tex:31775–31797)의 첫 부등식 S(𝐏) ≥ S(𝐏′), s(𝐏) ≤ s(𝐏′)(𝐏′ 은 𝐏 의 각 P_j 에 점을 더한 분할)은 이 항목의 (1)의 (ii)와 같은 결론이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 선택을 줄인 반례). 자기 검토에서 상수함수에서 거짓이던 문장 1건과 다른 항목 예시에 기대던 근거를 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^n$의 닫힌 상자와 부피는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, 상자의 분할과 작은 상자 $R_\alpha$, 첨수 열의 집합 $\Lambda(\mathbf{P})$는 [[partition-of-a-box|상자의 분할]]의 것이며, 세분, 공통 세분, 부모 첨수 함수 $\pi$는 [[refinement-of-a-box-partition|상자의 분할의 세분]]의 것이다. 상자 위의 다르부 합 $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$와 $m_\alpha$, $M_\alpha$는 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 것이다. 아래에서 $n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고, $f : R \to \mathbb{R}$는 유계이다.

1. (세분) $\mathbf{P}'$이 $R$의 분할 $\mathbf{P}$의 세분이고 $\pi$가 그 부모 첨수 함수이며, $\mathbf{P}'$의 $\beta$번째 작은 상자 위의 하한과 상한을 $m'_\beta$, $M'_\beta$라 하자.
   - (i) $\beta \in \Lambda(\mathbf{P}')$이고 $\alpha = \pi(\beta)$이면 $m_\alpha \le m'_\beta \le M'_\beta \le M_\alpha$이다.
   - (ii)
     $$
     \begin{aligned}
     L(\mathbf{P}, f) &\le L(\mathbf{P}', f) \\
     &\le U(\mathbf{P}', f) \\
     &\le U(\mathbf{P}, f)
     \end{aligned}
     $$
     이다.
2. (두 분할) $\mathbf{P}_1$, $\mathbf{P}_2$가 $R$의 분할이면 $L(\mathbf{P}_1, f) \le U(\mathbf{P}_2, f)$이다.
3. (상합과 하합의 차) $\mathbf{P}'$이 $\mathbf{P}$의 세분이면
   $$
   \begin{aligned}
   &U(\mathbf{P}', f) - L(\mathbf{P}', f) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f)
   \end{aligned}
   $$
   이다.
:::

:::english
Closed boxes in $\mathbb{R}^n$ and their volume, partitions of a box, subboxes $R_\alpha$, sets of index sequences $\Lambda(\mathbf{P})$, refinements, common refinements, the parent index function $\pi$, and the Darboux sums $L(\mathbf{P}, f)$, $U(\mathbf{P}, f)$ with $m_\alpha$, $M_\alpha$ are as in the corresponding entries. Below, $n$ is a natural number, $R$ is a nondegenerate closed box in $\mathbb{R}^n$, and $f : R \to \mathbb{R}$ is bounded.

1. (Refinement) Let $\mathbf{P}'$ be a refinement of a partition $\mathbf{P}$ of $R$, $\pi$ its parent index function, and $m'_\beta$, $M'_\beta$ the infimum and supremum over the $\beta$th subbox of $\mathbf{P}'$.
   - (i) If $\beta \in \Lambda(\mathbf{P}')$ and $\alpha = \pi(\beta)$, then $m_\alpha \le m'_\beta \le M'_\beta \le M_\alpha$.
   - (ii)
     $$
     \begin{aligned}
     L(\mathbf{P}, f) &\le L(\mathbf{P}', f) \\
     &\le U(\mathbf{P}', f) \\
     &\le U(\mathbf{P}, f).
     \end{aligned}
     $$
2. (Two partitions) If $\mathbf{P}_1$, $\mathbf{P}_2$ are partitions of $R$, then $L(\mathbf{P}_1, f) \le U(\mathbf{P}_2, f)$.
3. (Difference of upper and lower sums) If $\mathbf{P}'$ is a refinement of $\mathbf{P}$, then
   $$
   \begin{aligned}
   &U(\mathbf{P}', f) - L(\mathbf{P}', f) \\
   &\quad \le U(\mathbf{P}, f) - L(\mathbf{P}, f).
   \end{aligned}
   $$
:::

## 직관

칼집을 더 넣어 작은 상자를 잘게 자르면, 잘린 조각 위에서의 바닥은 원래 작은 상자의 바닥보다 낮아질 수 없습니다. 조각은 원래 작은 상자의 일부이므로, 조각 위의 값들은 원래의 값들 가운데 일부이기 때문입니다. 그래서 바닥으로 세운 기둥들의 부피의 합인 하합은 커지거나 그대로이고, 천장으로 세운 상합은 작아지거나 그대로입니다. 비유와 정의가 맞는 곳은 "조각 위의 값의 집합이 원래 작은 상자 위의 값의 집합의 부분집합"이라는 점이고, 이것이 (1)의 (i)입니다.

(2)는 두 분할이 서로 세분 관계가 아니어도, 둘을 함께 세분한 공통 세분을 거치면 한쪽의 하합이 다른 쪽의 상합을 넘지 못한다는 말입니다. 다음 항목에서 하적분이 상적분 이하라는 것이 이것에서 나옵니다.

## 증명

:::idea
원래 작은 상자의 바닥 $m_\alpha$에 그 부피를 곱한 것은, 그 작은 상자에서 잘려 나온 조각들의 부피에 $m_\alpha$를 곱해 더한 것과 같다. 조각마다 $m_\alpha$를 조각의 바닥 $m'_\beta$로 바꾸면 커지거나 그대로이고, 모든 조각을 모으면 세분의 하합이다.
:::

:::hint
(1)의 (i): $R'_\beta \subseteq R_\alpha$이므로 [[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (1)의 (iii)을 쓴다.
:::

:::hint
(2): [[refinement-of-a-box-partition|세분]]의 (2)의 공통 세분 $\mathbf{S}$를 두고 $L(\mathbf{P}_1, f) \le L(\mathbf{S}, f) \le U(\mathbf{S}, f) \le U(\mathbf{P}_2, f)$를 보인다.
:::

:::proof
"세분 ($n$)", "다르부 ($n$)", "상자 분할 ($n$)", "합 ($n$)"은 각각 [[refinement-of-a-box-partition]], [[darboux-sums-on-a-box]], [[partition-of-a-box]], [[sum-over-a-finite-set]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이며, (K…)는 [[real-number-arithmetic]]의 진술이다. 상자 분할 (1)의 (iv)에 의해 $\Lambda(\mathbf{P})$, $\Lambda(\mathbf{P}')$은 유한집합이고, 세분 (5)의 (i)에 의해 $\pi^{-1}(\{\alpha\})$도 첨수 열의 집합이므로 유한집합이다.

**1의 증명.** (i): 세분 (4)에 의해 $R'_\beta \subseteq R_\alpha$이고, 상자 분할 (2)와 [[closed-box-in-rn]]의 (1)에 의해 $R'_\beta$는 공집합이 아니다. 다르부 (1)의 (iii)을 $D = R_\alpha$와 그 부분집합 $A = R'_\beta$에 쓰면 $m_\alpha \le m'_\beta \le M'_\beta \le M_\alpha$이다.

(ii): 하합에 대하여, 세분 (5)의 (iii), 합 (4)의 (i), (i)과 합 (4)의 (ii), 세분 (5)의 (iv)를 차례로 쓰면
$$
\begin{aligned}
L(\mathbf{P}, f) &= \sum_{\alpha \in \Lambda(\mathbf{P})} m_\alpha \operatorname{vol}(R_\alpha) \\
&= \sum_{\alpha} \sum_{\beta \in \pi^{-1}(\{\alpha\})} m_\alpha \operatorname{vol}(R'_\beta) \\
&\le \sum_{\alpha} \sum_{\beta \in \pi^{-1}(\{\alpha\})} m'_\beta \operatorname{vol}(R'_\beta) \\
&= \sum_{\beta \in \Lambda(\mathbf{P}')} m'_\beta \operatorname{vol}(R'_\beta) \\
&= L(\mathbf{P}', f)
\end{aligned}
$$
이다. 둘째와 셋째 줄의 바깥 합은 $\alpha \in \Lambda(\mathbf{P})$ 위의 합이다. 둘째 줄은 $m_\alpha \operatorname{vol}(R_\alpha) = m_\alpha \sum_{\beta \in \pi^{-1}(\{\alpha\})} \operatorname{vol}(R'_\beta)$(세분 (5)의 (iii))에 합 (4)의 (i)을 쓴 것이다. 셋째 줄: $\beta \in \pi^{-1}(\{\alpha\})$이면 $\pi(\beta) = \alpha$이므로 (i)에 의해 $m_\alpha \le m'_\beta$이고, 상자 분할 (2)에 의해 $0 < \operatorname{vol}(R'_\beta)$이므로 순서 (4)의 (iii)에 의해 $m_\alpha \operatorname{vol}(R'_\beta) \le m'_\beta \operatorname{vol}(R'_\beta)$이다. 합 (4)의 (ii)를 안쪽 합에, 다시 바깥쪽 합에 쓴다. 넷째 줄은 세분 (5)의 (iv)를 $g(\beta) = m'_\beta \operatorname{vol}(R'_\beta)$에 쓴 것이다. 상합은 같은 사슬에서 $m$을 $M$으로 바꾸고 (i)의 $M'_\beta \le M_\alpha$를 써서 부등호를 뒤집는다. 가운데 부등식 $L(\mathbf{P}', f) \le U(\mathbf{P}', f)$는 다르부 (4)이다.

**2의 증명.** 세분 (2)에 의해 $k$에서의 값이 $P_{1,k} \cup P_{2,k}$인 함수 $\mathbf{S}$는 $\mathbf{P}_1$과 $\mathbf{P}_2$의 공통 세분이다(여기서 $P_{1,k}$, $P_{2,k}$는 $\mathbf{P}_1$, $\mathbf{P}_2$의 $k$번째 집합이다). (1)의 (ii)를 $\mathbf{P}_1$과 그 세분 $\mathbf{S}$에 쓰면 $L(\mathbf{P}_1, f) \le L(\mathbf{S}, f) \le U(\mathbf{S}, f)$이고, $\mathbf{P}_2$와 그 세분 $\mathbf{S}$에 쓰면 $U(\mathbf{S}, f) \le U(\mathbf{P}_2, f)$이다. 순서 (1)의 (v)로 이으면 $L(\mathbf{P}_1, f) \le U(\mathbf{P}_2, f)$이다.

**3의 증명.** (1)의 (ii)에 의해 $U(\mathbf{P}', f) \le U(\mathbf{P}, f)$이고 $L(\mathbf{P}, f) \le L(\mathbf{P}', f)$이다. 순서 (3)의 (iii)에 의해 $-L(\mathbf{P}', f) \le -L(\mathbf{P}, f)$이고, 순서 (2)의 (iii)으로 두 부등식을 더하면 결론이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[반평면의 지시함수의 2등분과 4등분]
$(0, 0)$과 $(1, 1)$이 정하는 상자 위에서 $x_1 \le x_2$이면 $f(x) = 1$, 아니면 $f(x) = 0$인 함수를 봅시다. $m$등분 균등 분할의 $(i, j)$번째 작은 상자는 첫째 좌표가 $\tfrac{i - 1}{m}$과 $\tfrac{i}{m}$ 사이, 둘째 좌표가 $\tfrac{j - 1}{m}$과 $\tfrac{j}{m}$ 사이입니다. 그 위의 값이 모두 $1$인 것은 정확히 $\tfrac{i}{m} \le \tfrac{j - 1}{m}$, 곧 $i + 1 \le j$일 때이고, 값 $1$인 점을 품는 것은 정확히 $i - 1 \le j$일 때입니다. 2등분에서는 앞의 것이 $(1, 2)$ 하나, 뒤의 것이 넷이므로 $L = \tfrac{1}{4}$, $U = 1$입니다. 4등분 균등 분할은 [[refinement-of-a-box-partition|세분]]의 (6)에 의해 그 세분입니다. 4등분에서 작은 상자 $16$개 가운데 값이 모두 $1$인 것은 $i + 1 \le j$인 쌍 $6$개이고, 값 $1$인 점을 품는 것은 $i - 1 \le j$인 쌍 $13$개입니다($i \ge j + 2$인 쌍 $(3, 1)$, $(4, 1)$, $(4, 2)$만 빠집니다). 따라서 $L = \tfrac{6}{16} = \tfrac{3}{8}$, $U = \tfrac{13}{16}$이고 $\tfrac{1}{4} \le \tfrac{3}{8} \le \tfrac{13}{16} \le 1$로 (1)의 (ii)대로입니다. 차는 $\tfrac{3}{4}$에서 $\tfrac{7}{16}$으로 줄었습니다((3)).
:::

:::example[세분 관계가 없는 두 분할]
같은 $f$에서 $\mathbf{P}_1 = (\{0, 1\}, \{0, \tfrac{1}{2}, 1\})$, $\mathbf{P}_2 = (\{0, \tfrac{1}{2}, 1\}, \{0, 1\})$는 서로의 세분이 아닙니다. $\mathbf{P}_1$의 작은 상자 둘은 아래 띠와 위 띠이고, 위 띠($x_2 \ge \tfrac{1}{2}$)에도 $(1, \tfrac{1}{2})$처럼 값이 $0$인 점이 있으므로 두 바닥이 모두 $0$이고 $L(\mathbf{P}_1, f) = 0$입니다. $\mathbf{P}_2$의 두 작은 상자(왼쪽 띠와 오른쪽 띠)는 모두 대각선의 점을 품어 천장이 $1$이므로 $U(\mathbf{P}_2, f) = 1$입니다. (2)대로 $0 \le 1$입니다. (1)은 세분에 대해서만 말하고, 세분 관계가 없는 두 분할의 하합끼리는 이 항목이 주는 부등식이 없습니다. 둘 사이를 잇는 것은 공통 세분 $(\{0, \tfrac{1}{2}, 1\}, \{0, \tfrac{1}{2}, 1\})$, 곧 2등분 균등 분할입니다.
:::

## 확인 질문

:::check[$\mathbf{P}'$이 $\mathbf{P}$의 세분이고 $L(\mathbf{P}, f) = U(\mathbf{P}, f)$이면 $L(\mathbf{P}', f)$와 $U(\mathbf{P}', f)$는 무엇인가?]
둘 다 $L(\mathbf{P}, f)$와 같습니다. (1)의 (ii)에 의해 $L(\mathbf{P}, f) \le L(\mathbf{P}', f) \le U(\mathbf{P}', f) \le U(\mathbf{P}, f) = L(\mathbf{P}, f)$이므로 사슬의 모든 수가 같습니다.
:::

:::check[$\mathbb{R}^1$의 상자 $\{te_1 : 0 \le t \le 2\}$ 위의 $f(te_1) = t$에서 분할 $(\{0, 2\})$와 그 세분 $(\{0, 1, 2\})$의 다르부 합은?]
$(\{0, 2\})$에서는 작은 상자가 하나이고 $f$의 값이 $0$부터 $2$까지이므로 $L = 0 \cdot 2 = 0$, $U = 2 \cdot 2 = 4$입니다. $(\{0, 1, 2\})$에서는 두 작은 상자 위의 값이 $0$부터 $1$까지, $1$부터 $2$까지이므로 $L = 0 \cdot 1 + 1 \cdot 1 = 1$, $U = 1 \cdot 1 + 2 \cdot 1 = 3$입니다. $0 \le 1 \le 3 \le 4$로 (1)의 (ii)대로이고, 차는 $4$에서 $2$로 줄었습니다((3)).
:::
