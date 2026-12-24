---
title: 1차 문장의 0–1 법칙
title_en: The zero–one law for first-order sentences
aliases: [그래프의 1차 문장의 영일 법칙, 유한 그래프의 0–1 법칙, 0–1 law for graphs, zero–one law for first-order logic]
kind: theorem
field: logic-foundations
msc: ["03C13", "05C80"]
level: undergrad
summary: 그래프의 언어의 문장마다, 꼭짓점이 N 개인 무작위 그래프에서 그 문장이 참일 확률은 N 이 커질 때 0 이나 1 로 수렴한다. 1 로 수렴하는 것은 정확히 라도 그래프에서 참일 때이므로 극한은 변의 확률과 무관하다. 변의 확률이 2분의 1이면 이것은 꼭짓점에 이름표를 붙인 그래프의 비율에 관한 말이고, 꼭짓점이 짝수 개라는 것 같은 성질을 문장으로 말할 수 없음을 알려 준다.
requires: [first-order-language, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, finitely-axiomatizable-class, orders-and-graphs-as-structures, extension-axioms-for-graphs, rado-graph, theory-of-the-rado-graph, extension-axioms-in-random-graphs, random-graph, discrete-probability-space, properties-of-probability, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, subsequence, limit-is-unique, finite-set, number-of-elements-is-unique, graph, even-and-odd, bernoulli-inequality]
proof: full
sources:
  - ref: cameron-random-graph
    loc: "1.6 First-order theory of random graphs 절, Theorem 6 과 증명, Corollary 1 과 그 다음 문단, p.10; 1.1 Introduction 절, Remark 1, p.3"
    checked: original
    note: "출처는 성질이 거의 모든 유한 무작위 그래프에서 성립한다는 것을 꼭짓점 N 개인 그래프 가운데 그 성질을 갖는 것의 비율이 N → ∞ 일 때 1 로 간다는 뜻으로 정한다. Theorem 6 의 (a) ⇔ (b)가 (2)의 (ii)와 (3)이고 Corollary 1 이 (3)의 끝 문장이다. 증명의 길(확장 공리 유한 개로 줄이고 확률의 어림을 쓰며, 참이 아니면 부정에 같은 말을 한다)도 출처의 것이다. 출처는 비율, 곧 변의 확률이 1/2 인 경우를 진술하고, 이 항목은 0 < p < 1 인 아무 p 에서 진술한다. Corollary 1 다음 문단은 연결성이나 해밀턴 사이클을 갖는다는 것이 1차 문장이 아니며, 흥미로운 결과의 대부분은 변의 확률을 N 과 함께 0 으로 보내어 얻는다고 적는다. 반례 '변의 확률이 꼭짓점의 개수에 따라 달라지면'이 그런 경우이다. Remark 1 은 변의 확률이 0 으로 가는 유한 무작위 그래프의 1차 이론에 관한 연구를 가리킨다. 출처는 이 절의 이론을 Glebskii 등, Fagin, Blass 와 Harary 에게 돌린다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "6.2절, 첫 문단, p.34"
    checked: original
    note: "출처는 변의 확률이 1/2 일 때 문장 Φ 가 참일 확률 p_n(Φ)가 0 이나 1 로 간다는 것을 'The 0-1 law established by Glebskii et al. [32] and, independently, by Fagin [29]' 로 소개한다. 이 항목의 (2)의 (ii)이다. 출처의 6.2절은 이어서 수렴의 빠르기를 양화사 깊이의 함수로 다루는데, 이 항목은 다루지 않는다. 같은 쪽은 변의 확률을 1/2 로 가는 p(n)으로 바꾸면 양화사 깊이가 log n 쯤으로 커지는 문장에서 확률이 0 이나 1 에 가까워지지 않는 경우가 있다고 적는데, 반례 '변의 확률이 꼭짓점의 개수에 따라 달라지면'은 문장을 하나로 정해 두고 변의 확률을 0 으로 보낸다. (1)의 어림은 문장마다 정해지는 S 에 대한 것이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, 연습문제 ex_RGnonfiniteaxiom, relational.tex:336–341"
    checked: original
    note: "연습문제의 뒷부분이 확장 공리의 이론을 유한 개의 문장으로 말할 수 없음을 보이라고 하며, (4)의 (ii)이다. 출처의 힌트는 유전적 유한집합으로 만든 그래프를 고치라는 것이고, 이 항목은 유한한 무작위 그래프로 증명한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
$L_{\mathrm{gr}}$-문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. "유한 개의 문장으로 말할 수 있다"는 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 것이고, $T_{\mathrm{gr}}$와 그래프를 구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이며, $\mathrm{Ext}_{m,n}$과 $T_{\mathrm{rg}}$는 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이고 $\mathfrak{G}_{\mathrm{Ra}}$는 [[rado-graph|라도 그래프]]의 것이다. 무작위 그래프의 확률 $P_{N,p}$와 $G_E$는 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이고, $G_E \models A$와 $P_{N,p}(G_E \models A)$는 [[extension-axioms-in-random-graphs|무작위 그래프와 확장 공리]]의 뜻이다. 극한은 [[limit-of-sequence|수열의 극한]]의 것이다.

$N$은 자연수이고 $p$는 $0 < p < 1$인 실수, $q = 1 - p$이며, $A$는 $L_{\mathrm{gr}}$-문장이다. $p$는 $N$이 달라져도 같은 수이다. 그래프 $G$를 구조로 본 것이 $A$를 참으로 만들 때 $G \models A$로 쓴다.

1. (유한 개의 확장 공리로 줄이기) $0$ 이상인 정수의 순서쌍의 유한집합 $S$가 $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : (m, n) \in S\} \models A$를 만족하고, 모든 $(m, n) \in S$에서 $N \ge m + n$이면
   $$
   \begin{aligned}
   &P_{N,p}(G_E \not\models A) \\
   &\le \sum_{(m,n) \in S} N^{m+n} \\
   &\qquad \cdot (1 - p^m q^n)^{N-m-n}
   \end{aligned}
   $$
   이다. $\mathfrak{G}_{\mathrm{Ra}} \models A$이면 그런 $S$가 있다.
2. (0–1 법칙)
   - (i) $\mathfrak{G}_{\mathrm{Ra}} \models A$이면 $\lim_{N \to \infty} P_{N,p}(G_E \models A) = 1$이고, $\mathfrak{G}_{\mathrm{Ra}} \not\models A$이면 $\lim_{N \to \infty} P_{N,p}(G_E \models A) = 0$이다.
   - (ii) 따라서 극한은 언제나 있고 $0$이거나 $1$이며 $p$와 무관하다. 극한이 $1$인 것은 정확히 $\mathfrak{G}_{\mathrm{Ra}} \models A$일 때이고, 정확히 $T_{\mathrm{rg}} \models A$일 때이다.
3. (이름표 붙은 그래프의 비율) 꼭짓점 집합이 $\{1, \dots, N\}$인 그래프 전체의 집합은 유한집합이다. 그 가운데 $A$가 참인 것의 비율은 $P_{N,1/2}(G_E \models A)$이고, $N \to \infty$일 때 $\mathfrak{G}_{\mathrm{Ra}} \models A$이면 $1$로, 아니면 $0$으로 수렴한다.
4. (유한한 모형)
   - (i) $\mathfrak{G}_{\mathrm{Ra}} \models A$이면, 자연수 $N_0$으로서 모든 $N \ge N_0$에 대하여 꼭짓점이 $N$개이고 $A$가 참인 그래프가 있는 것이 있다. $T_{\mathrm{rg}}$의 유한 부분집합은 모두 정의역이 유한집합인 모형을 갖는다.
   - (ii) $T_{\mathrm{rg}}$를 유한 개의 문장으로 말할 수 없다.
5. (문장으로 말할 수 없는 성질)
   - (i) 모든 그래프 $G$에서 "$G \models A$인 것은 정확히 $G$의 꼭짓점의 개수가 짝수일 때"인 $L_{\mathrm{gr}}$-문장 $A$는 없다.
   - (ii) 모든 그래프 $G$에서 "$G \models A$인 것은 정확히 $G$의 변의 개수가 짝수일 때"인 $L_{\mathrm{gr}}$-문장 $A$는 없다.
:::

:::english
Let $N$ be a natural number, $p$ a real number with $0 < p < 1$, $q = 1 - p$, and $A$ an $L_{\mathrm{gr}}$-sentence. The number $p$ does not depend on $N$. We write $G \models A$ if $A$ is true in the graph $G$ regarded as a structure.

1. (Reduction to finitely many extension axioms) Suppose that $S$ is a finite set of ordered pairs of integers $\ge 0$ with $T_{\mathrm{gr}} \cup \{\mathrm{Ext}_{m,n} : (m, n) \in S\} \models A$ and that $N \ge m + n$ for all $(m, n) \in S$. Then
   $$
   \begin{aligned}
   &P_{N,p}(G_E \not\models A) \\
   &\le \sum_{(m,n) \in S} N^{m+n} \\
   &\qquad \cdot (1 - p^m q^n)^{N-m-n}.
   \end{aligned}
   $$
   If $\mathfrak{G}_{\mathrm{Ra}} \models A$, then such an $S$ exists.
2. (Zero–one law)
   - (i) If $\mathfrak{G}_{\mathrm{Ra}} \models A$, then $\lim_{N \to \infty} P_{N,p}(G_E \models A) = 1$; if $\mathfrak{G}_{\mathrm{Ra}} \not\models A$, then $\lim_{N \to \infty} P_{N,p}(G_E \models A) = 0$.
   - (ii) Hence the limit always exists, is $0$ or $1$, and does not depend on $p$. It is $1$ if and only if $\mathfrak{G}_{\mathrm{Ra}} \models A$, and if and only if $T_{\mathrm{rg}} \models A$.
3. (Proportion of labelled graphs) The set of all graphs with vertex set $\{1, \dots, N\}$ is finite. The proportion of those in which $A$ is true is $P_{N,1/2}(G_E \models A)$; as $N \to \infty$ it converges to $1$ if $\mathfrak{G}_{\mathrm{Ra}} \models A$ and to $0$ otherwise.
4. (Finite models)
   - (i) If $\mathfrak{G}_{\mathrm{Ra}} \models A$, then there is a natural number $N_0$ such that for every $N \ge N_0$ there is a graph with $N$ vertices in which $A$ is true. Every finite subset of $T_{\mathrm{rg}}$ has a model with finite domain.
   - (ii) $T_{\mathrm{rg}}$ is not finitely axiomatizable.
5. (Properties not expressible by a sentence)
   - (i) There is no $L_{\mathrm{gr}}$-sentence $A$ such that for every graph $G$, $G \models A$ if and only if the number of vertices of $G$ is even.
   - (ii) There is no $L_{\mathrm{gr}}$-sentence $A$ such that for every graph $G$, $G \models A$ if and only if the number of edges of $G$ is even.
:::

## 직관

꼭짓점마다 동전을 던져 변을 정한 큰 그래프를 두고 그래프의 언어로 물음을 하나 던진다고 합시다. 물음이 무엇이든 꼭짓점이 충분히 많으면 답은 거의 정해져 있습니다. "반반이다" 같은 답은 나오지 않습니다. 아주 큰 표본을 놓고 하는 여론 조사에서 모든 문항의 답이 한쪽으로 쏠리는 것과 같습니다.

까닭은 문장 하나가 볼 수 있는 것이 적기 때문입니다. 라도 그래프에서 참인 문장은 유한 개의 확장 공리에서 따라 나오고, 정해진 유한 개의 확장 공리는 큰 그래프에서 거의 언제나 모두 참입니다. 라도 그래프에서 거짓인 문장은 부정이 참이므로 같은 말을 부정에 하면 됩니다. 무한한 그래프 하나가 유한한 그래프들의 경향을 정합니다.

## 증명

:::idea
라도 그래프에서 참인 문장 $A$를 확장 공리 유한 개로 귀결하게 하는 것은 [[theory-of-the-rado-graph|라도 그래프의 이론]]의 (2)이고, 이것은 콤팩트성에서 나왔다. $G_E$에서 그 유한 개가 모두 참이면 $A$도 참이므로, $A$가 거짓일 확률은 그 가운데 하나라도 거짓일 확률 이하이다. 나머지는 [[extension-axioms-in-random-graphs|무작위 그래프와 확장 공리]]의 어림이다.
:::

:::hint[1]
$\mathfrak{G}_{\mathrm{Ra}} \models A$일 때, $A$가 $G_E$에서 거짓이면 $G_E$에서 거짓인 확장 공리가 정해진 유한 개 가운데 있습니다. 왜 그렇습니까?
:::

:::hint[2]
$\mathfrak{G}_{\mathrm{Ra}} \not\models A$이면 $\neg A$에 앞의 결과를 쓰십시오. $P_{N,p}(G_E \models \neg A)$와 $P_{N,p}(G_E \models A)$의 합은 얼마입니까?
:::

:::hint[3]
(5)의 (ii)에서는 쌍 $\{1, 2\}$가 변인지 아닌지를 뒤집어 보십시오. 변의 개수의 짝홀이 어떻게 됩니까?
:::

:::proof
**(1)** 모든 표본점 $E$에서 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (2)에 의해 $G_E$를 구조로 본 것은 $T_{\mathrm{gr}}$의 모형이다. 모든 $(m, n) \in S$에서 $G_E \models \mathrm{Ext}_{m,n}$이면 가정에 의해 $G_E \models A$이다. 따라서 $G_E \not\models A$이면 $G_E \not\models \mathrm{Ext}_{m,n}$인 $(m, n) \in S$가 있다. 곧 사건 $G_E \not\models A$는 $S$의 순서쌍 $(m, n)$에 대한 유한 개의 사건 $G_E \not\models \mathrm{Ext}_{m,n}$의 합집합의 부분집합이다. [[properties-of-probability|확률의 기본 성질]]의 (1), (7)의 (i)과 [[extension-axioms-in-random-graphs|무작위 그래프와 확장 공리]]의 (2)에 의해 부등식이 성립한다. $S = \emptyset$이면 양쪽이 모두 $0$이다. $\mathfrak{G}_{\mathrm{Ra}} \models A$일 때 그런 $S$가 있다는 것은 [[theory-of-the-rado-graph|라도 그래프의 이론]]의 (2)의 (가) ⇒ (다)이다.

**(2)** (i) $\mathfrak{G}_{\mathrm{Ra}} \models A$라 하고 (1)의 $S$를 하나 잡자. 모든 $(m, n) \in S$에서 $G_E \models \mathrm{Ext}_{m,n}$이라는 사건은 사건 $G_E \models A$의 부분집합이다. 앞의 사건의 확률은 무작위 그래프와 확장 공리의 (3)의 (ii)에 의해 $1$로 수렴하고 확률은 모두 $1$ 이하이므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $P_{N,p}(G_E \models A)$도 $1$로 수렴한다.

$\mathfrak{G}_{\mathrm{Ra}} \not\models A$이면 $\mathfrak{G}_{\mathrm{Ra}} \models \neg A$이므로 $P_{N,p}(G_E \models \neg A)$는 $1$로 수렴한다. 구조마다 $A$와 $\neg A$ 가운데 정확히 하나가 참이므로 확률의 기본 성질의 (2)에 의해 $P_{N,p}(G_E \models A) = 1 - P_{N,p}(G_E \models \neg A)$이고, 이것은 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $0$으로 수렴한다.

(ii) $\mathfrak{G}_{\mathrm{Ra}} \models A$이거나 $\mathfrak{G}_{\mathrm{Ra}} \not\models A$이고, 어느 쪽인지는 $p$와 무관하므로 (i)에서 나온다. $\mathfrak{G}_{\mathrm{Ra}} \models A$인 것이 정확히 $T_{\mathrm{rg}} \models A$일 때라는 것은 라도 그래프의 이론의 (2)이다.

**(3)** [[random-graph|변의 확률이 p 인 무작위 그래프]]에서 $E$를 $G_E$로 보내는 것은 표본공간에서 꼭짓점 집합이 $\{1, \dots, N\}$인 그래프 전체의 집합으로의 전단사이고, 표본공간은 같은 항목의 (1)에 의해 유한집합이다. 같은 항목의 (6)의 (i)에 의해 $p = 1/2$일 때 사건의 확률은 그 원소의 개수를 표본공간의 원소의 개수로 나눈 것이므로 $A$가 참인 그래프의 비율이다. 나머지는 (2)를 $p = 1/2$에 쓴 것이다.

**(4)** (i) (2)에 의해 $P_{N,1/2}(G_E \models A)$가 $1$로 수렴하므로, 자연수 $N_0$으로서 모든 $N \ge N_0$에서 이 확률이 $1/2$보다 큰 것이 있다. 확률이 $0$보다 큰 사건은 공집합이 아니므로 $G_E \models A$인 $E$가 있다. $\Gamma$가 $T_{\mathrm{rg}}$의 유한 부분집합이면 $\Gamma$의 원소의 유한 연언 $A$는 $\mathfrak{G}_{\mathrm{Ra}}$에서 참이므로($\Gamma = \emptyset$이면 $A = \top$으로 둔다), $A$가 참인 그래프가 있다. 이것을 구조로 본 것은 정의역이 유한집합인 $\Gamma$의 모형이다.

(ii) [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (3)에 의해 $T_{\mathrm{rg}}$의 모형의 정의역은 무한집합이다. 따라서 (i)의 $\Gamma$의 모형은 $T_{\mathrm{rg}}$의 모형이 아니다. $\Gamma$가 $T_{\mathrm{rg}}$의 아무 유한 부분집합이므로 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 (2)의 끝 문장에 의해 결론을 얻는다.

**(5)** (i) 그런 $A$가 있으면 $P_{N,1/2}(G_E \models A)$는 $N$이 짝수일 때 $1$이고 홀수일 때 $0$이다. 이 수열에는 $1$로 수렴하는 부분수열과 $0$으로 수렴하는 부분수열이 있으므로 [[subsequence|부분수열]]의 (3)에 의해 수렴하지 않는다. 이것은 (2)의 (ii)와 모순이다.

(ii) 그런 $A$가 있다고 하자. $N \ge 2$이고 $e = \{1, 2\}$라 하자. $e \in E$이면 $E - \{e\}$를, $e \notin E$이면 $E \cup \{e\}$를 $E$에 대응시키는 함수는 두 번 합성하면 항등함수이므로 표본공간에서 자신으로의 전단사이다. 이 함수는 변의 개수를 $1$만큼 바꾸므로 $|E|$가 짝수인 표본점 전체의 집합과 홀수인 표본점 전체의 집합 사이의 전단사를 준다. 두 집합은 원소의 개수가 같고 합집합이 표본공간이며 서로소이므로, $N \ge 2$인 모든 $N$에서 $P_{N,1/2}(G_E \models A) = 1/2$이다. 극한이 $0$도 $1$도 아니므로 (2)의 (ii)와 모순이다.
:::

## 예시와 반례

:::example[어느 두 꼭짓점이나 거리가 2 이하인 그래프]
문장 $\forall x_1 \forall x_2\, \delta_2$는 "어느 두 꼭짓점 사이에나 길이가 $2$ 이하인 걸음이 있다"는 뜻입니다. [[theory-of-the-rado-graph|라도 그래프의 이론]]의 (3)의 (i)에 의해 $S = \{(1, 0), (2, 0)\}$이 이 문장을 귀결합니다. $p = 1/2$이면 (1)의 한계는 $N (1/2)^{N-1} + N^2 (3/4)^{N-2}$이고 $N = 50$에서 $0.003$보다 작습니다. 곧 꼭짓점이 $50$개인 그래프 가운데 $99.7\%$가 넘는 것에서 이 문장이 참입니다. 꼭짓점이 적을 때는 사정이 다릅니다. 꼭짓점이 $6$개인 그래프 $32768$개 가운데에서는 $10924$개, 약 $33\%$에서만 참입니다.
:::

:::example[삼각형과 고립된 꼭짓점]
꼭짓점이 $N$개인 그래프 가운데 서로 인접한 꼭짓점 세 개를 갖는 것의 비율은 $N = 3, 4, 5, 6$에서 약 $0.125$, $0.359$, $0.621$, $0.823$입니다. 라도 그래프에서 참인 문장이므로 비율은 $1$로 갑니다. 이웃이 없는 꼭짓점을 갖는 것의 비율은 같은 $N$에서 $0.5$, 약 $0.359$, $0.25$, 약 $0.162$이고 $0$으로 갑니다. "이웃이 없는 꼭짓점이 있다"는 $\mathrm{Ext}_{1,0}$의 부정이어서 라도 그래프에서 거짓입니다.
:::

:::counterexample[상수 기호를 하나 더하면]
어휘를 $0$자리 항 기호 $c$ 하나와 한 자리 관계 기호 $\tilde{P}$ 하나로 두고, 정의역이 $\{1, \dots, N\}$인 구조를 모두 셉니다. $c$의 값이 $N$가지, $\tilde{P}$의 해석이 $2^N$가지이므로 $N \cdot 2^N$개입니다. 문장 $\tilde{P} c$가 참인 것은 $c$의 값이 $\tilde{P}$의 해석에 드는 것이므로 $N \cdot 2^{N-1}$개입니다. 비율은 모든 $N$에서 정확히 $1/2$입니다. 상수 기호가 있으면 한 원소를 지목해 물을 수 있고, 그 물음의 답은 $N$이 커져도 쏠리지 않습니다. (2)는 그래프의 언어에 관한 정리입니다.
:::

:::counterexample[한 자리 함수 기호가 있으면]
어휘가 한 자리 항 기호 $f$ 하나이면 정의역이 $\{1, \dots, N\}$인 구조는 $\{1, \dots, N\}$에서 자신으로의 함수이고 $N^N$개입니다. 문장 $\forall x_1\, \neg\, f(x_1) \doteq x_1$이 참인 것은 값마다 $N - 1$가지를 고를 수 있으므로 $(N-1)^N$개이고, 비율은 $a_N = (1 - 1/N)^N$입니다. $N \ge 2$에서 $1/4 \le a_N < 1/2$입니다. $h > -1$일 때 $(1 + h)^N \ge 1 + Nh$라는 [[bernoulli-inequality|베르누이 부등식]]을 두 번 씁니다. $N \ge 2$이면
$$
\begin{aligned}
\frac{a_{N+1}}{a_N} &= \Bigl(1 + \frac{1}{N^2 - 1}\Bigr)^{N} \cdot \frac{N}{N+1} \\
&\ge \Bigl(1 + \frac{N}{N^2 - 1}\Bigr) \cdot \frac{N}{N+1} \\
&> \Bigl(1 + \frac{1}{N}\Bigr) \cdot \frac{N}{N+1} = 1
\end{aligned}
$$
이므로 $a_N$은 커지기만 하고 $a_N \ge a_2 = 1/4$입니다. 또 $a_N^{-1} = (1 + 1/(N-1))^N \ge 1 + N/(N-1) > 2$이므로 $a_N < 1/2$입니다. 비율은 $0$으로도 $1$로도 가지 않습니다.
:::

:::counterexample[변의 확률이 꼭짓점의 개수에 따라 달라지면]
$N \ge 3$이고 $M = N(N-1)/2$일 때 변의 확률을 $p_N = 1/M$로 둡시다. 변이 하나도 없을 확률은 $(1 - 1/M)^M$이고, 앞의 반례의 셈에 의해 $1/4$ 이상이고 $1/2$보다 작습니다. "변이 없다"는 $L_{\mathrm{gr}}$-문장이므로, $p$가 $N$과 무관한 수라는 가정을 빼면 (2)의 결론이 성립하지 않습니다. 이 강의는 $p$가 $N$에 따라 달라지는 경우를 더 다루지 않습니다.
:::

## 확인 질문

:::check[(5)의 (i)에서 "꼭짓점의 개수가 짝수이다"가 문장이 아니라는 것을 유한한 그래프만으로 보인 셈인가?]
그렇습니다. (5)의 (i)은 모든 **유한한** 그래프에서 맞는 문장이 없다고 말합니다. 무한한 구조에서 무엇이 참인지는 요구하지 않았습니다. 라도 그래프는 증명의 (2)를 거쳐 쓰였지만 결론에는 유한한 그래프만 나옵니다.
:::

:::check[$L_{\mathrm{gr}}$-문장 $A$가 꼭짓점이 $100$개인 그래프의 $99\%$에서 참이면 $A$는 라도 그래프에서 참인가?]
그렇다고 할 수 없습니다. (2)는 극한에 관한 말입니다. 예컨대 "꼭짓점이 $100$개 이하이다"는 $L_{\mathrm{gr}}$-문장 $\neg A_{\ge 101}$로 적을 수 있고 꼭짓점이 $100$개인 모든 그래프에서 참이지만, 라도 그래프에서는 거짓이고 비율은 $N \ge 101$에서 $0$입니다.
:::

:::check[(4)의 (i)에서 $T_{\mathrm{rg}}$의 유한 부분집합마다 유한한 모형이 있는데, $T_{\mathrm{rg}}$ 전체는 왜 유한한 모형을 갖지 않는가?]
유한 부분집합이 달라지면 모형도 달라지고 필요한 꼭짓점의 개수에 한계가 없기 때문입니다. 꼭짓점이 $N$개인 그래프에서는 $m + n = N$인 $\mathrm{Ext}_{m,n}$이 거짓입니다. 그래서 어떤 유한한 그래프도 확장 공리를 모두 만족하지는 않습니다.
:::
