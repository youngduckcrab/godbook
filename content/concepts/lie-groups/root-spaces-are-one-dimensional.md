---
title: 근 공간은 1차원이다
title_en: Root Spaces Are One-Dimensional
aliases: [근 공간의 차원, 근의 스칼라배, one-dimensional root spaces, multiples of a root]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 복소 반단순 리 대수의 근 공간은 모두 1차원이고, 근 α 의 복소수배 가운데 근인 것은 α 와 −α 뿐이다. 그래서 리 대수의 차원은 극대 토랄 부분대수의 차원과 근의 개수의 합이고, 킬링 형식은 근의 값만으로 적힌다.
requires: [dimension-over-a-field, span-and-independence-over-a-field, complex-field, finite-set, sum-over-a-finite-set-in-an-abelian-group, invariant-subspace-over-a-field, internal-direct-sum-of-submodules, trace-of-linear-map-over-a-field, lie-algebra, direct-sum-of-lie-algebras, ideals-and-centralizers-in-a-lie-algebra, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.2 Lie algebras of Cartan–Killing type, Lemma 2.2.7 과 그 증명, p.55–56, Exercise 2.2.11, p.57, Remark 2.2.14, p.59; 2.3 The Weyl group, Theorem 2.3.6 의 (b)와 그 증명, p.65–66; Chapter 1, 1.3 Solvable and semisimple Lie algebras, Exercise 1.3.3, p.16; Chapter 3, 3.2 Finite root systems, Exercise 3.2.18, p.135"
    checked: original
    note: "(1)의 증명은 Lemma 2.2.7 의 증명에 나오는 부분공간 M 과 h 의 대각합을 쓴다. 출처는 M 에 𝔱 전체를 넣고 고윳값이 대칭이라는 것으로 2 이상의 배수를 먼저 없애며, 이 항목은 𝔱 대신 h_α 가 생성하는 1차원 부분공간만 넣어 대각합 하나로 차원과 배수를 함께 얻는다. (2)는 출처의 Theorem 2.3.6 의 (b)에 해당하고, 출처는 바일 군으로 단순근의 경우로 옮겨 증명한다. 이 항목은 바일 군으로 옮기지 않고 모든 근에서 바로 따진다. 곱이 4 인 두 정수를 살피는 마지막 계산은 출처와 같다. Remark 2.2.14 의 관계식은 (4)의 (i), (ii)에 해당한다. 확인 질문 '$\\dim_{\\mathbb{C}} \\mathfrak{t} = 1$이고 $L$이 반단순이면 $L$은 무엇인가?' 는 Exercise 2.2.11 과, 확인 질문 '차원이 $4$인 반단순 복소 리 대수가 있는가?' 는 차원 4, 5, 7 을 묻는 Exercise 3.2.18 과 겹친다. 반례 '반단순이 아니면 동시 고유공간이 $1$차원이 아닐 수 있다' 의 리 대수는 Exercise 1.3.3 의 L_δ 에서 δ = 1 로 둔 것이다."
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Proposition 19.17, Corollary 19.18 과 그 증명, p.98"
    checked: original
    note: "Corollary 19.18 이 (1)이다. 출처는 α 의 배수인 근 공간을 모두 모은 부분 리 대수가 sl₂ 의 기약 표현이라는 것으로 증명한다. 이 항목은 기약 표현의 분류를 쓰지 않는다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras, Theorem 6.31 의 1, p.116"
    checked: original
    note: "(1)을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. 근의 집합 $\Phi$, 근 공간 $L_\alpha$, $\mathfrak{t}^\vee$ 위의 형식 $(\lambda, \mu)$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$와 $\mathfrak{sl}_2$-삼중은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], 킬링 형식 $\operatorname{Kil}_L$은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 것이다. $|\Phi|$는 [[finite-set|유한집합]] $\Phi$의 원소의 개수이다. 정수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다. 다음이 성립한다.

1. (차원과 정수배) 모든 $\alpha \in \Phi$에서 $\dim_{\mathbb{C}} L_\alpha = 1$이다. $k$가 정수이고 $k\alpha \in \Phi$이면 $k = 1$이거나 $k = -1$이다.
2. (복소수배) $\alpha \in \Phi$, $c \in \mathbb{C}$이고 $c\alpha \in \Phi$이면 $c = 1$이거나 $c = -1$이다. 따라서 $\alpha, \beta \in \Phi$이고 $\beta \ne \alpha$, $\beta \ne -\alpha$이면 열 $\alpha, \beta$는 $\mathfrak{t}^\vee$에서 일차독립이다.
3. (차원의 식) $\dim_{\mathbb{C}} L = \dim_{\mathbb{C}} \mathfrak{t} + |\Phi|$이고 $|\Phi|$는 짝수이다.
4. ($\mathfrak{sl}_2$-삼중) $\alpha \in \Phi$라 하자.
   - (i) $e_\alpha \in L_\alpha$, $e_\alpha \ne 0_L$이면 $[e_\alpha, f_\alpha] = h_\alpha$인 $f_\alpha \in L_{-\alpha}$는 정확히 하나 있고, $L_\alpha = \operatorname{span}_{\mathbb{C}}(e_\alpha)$, $L_{-\alpha} = \operatorname{span}_{\mathbb{C}}(f_\alpha)$이다. 또
     $$
     \operatorname{Kil}_L(e_\alpha, f_\alpha) = \frac{2}{(\alpha, \alpha)}
     $$
     이다.
   - (ii) $e_\alpha, h_\alpha, f_\alpha$가 $\alpha$의 $\mathfrak{sl}_2$-삼중이면, $\alpha$의 $\mathfrak{sl}_2$-삼중은 정확히 $0$이 아닌 $c \in \mathbb{C}$에 대한 $ce_\alpha, h_\alpha, c^{-1}f_\alpha$이다.
   - (iii) $S_\alpha = L_\alpha + \operatorname{span}_{\mathbb{C}}(h_\alpha) + L_{-\alpha}$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 $L$의 부분 리 대수이고, $\alpha$의 모든 $\mathfrak{sl}_2$-삼중 $e_\alpha, h_\alpha, f_\alpha$에서 $S_\alpha = \operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$이다. $S_{-\alpha} = S_\alpha$이다.
5. (킬링 형식) 모든 $h, h' \in \mathfrak{t}$와 $\lambda, \mu \in \mathfrak{t}^\vee$에서
   $$
   \begin{aligned}
   \operatorname{Kil}_L(h, h') &= \sum_{\beta \in \Phi} \beta(h)\beta(h'), \\
   (\lambda, \mu) &= \sum_{\beta \in \Phi} (\beta, \lambda)(\beta, \mu)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and let $\mathfrak{t}$ be a maximal toral subalgebra of $L$. Let $\Phi$, $L_\alpha$ and the form $(\lambda, \mu)$ on $\mathfrak{t}^\vee$ be those of the root space decomposition, and let $h_\alpha$ and $\mathfrak{sl}_2$-triples be as defined for a root. We write $|\Phi|$ for the number of elements of the finite set $\Phi$. Integers written where a complex number is expected are read by the convention for the complex field. The following hold.

1. (Dimension and integer multiples) $\dim_{\mathbb{C}} L_\alpha = 1$ for every $\alpha \in \Phi$. If $k$ is an integer and $k\alpha \in \Phi$, then $k = 1$ or $k = -1$.
2. (Complex multiples) If $\alpha \in \Phi$, $c \in \mathbb{C}$ and $c\alpha \in \Phi$, then $c = 1$ or $c = -1$. Hence if $\alpha, \beta \in \Phi$ and $\beta \ne \alpha$, $\beta \ne -\alpha$, then the sequence $\alpha, \beta$ is linearly independent in $\mathfrak{t}^\vee$.
3. (Dimension formula) $\dim_{\mathbb{C}} L = \dim_{\mathbb{C}} \mathfrak{t} + |\Phi|$, and $|\Phi|$ is even.
4. ($\mathfrak{sl}_2$-triples) Let $\alpha \in \Phi$.
   - (i) If $e_\alpha \in L_\alpha$ and $e_\alpha \ne 0_L$, then there is exactly one $f_\alpha \in L_{-\alpha}$ with $[e_\alpha, f_\alpha] = h_\alpha$, and $L_\alpha = \operatorname{span}_{\mathbb{C}}(e_\alpha)$, $L_{-\alpha} = \operatorname{span}_{\mathbb{C}}(f_\alpha)$. Moreover
     $$
     \operatorname{Kil}_L(e_\alpha, f_\alpha) = \frac{2}{(\alpha, \alpha)}.
     $$
   - (ii) If $e_\alpha, h_\alpha, f_\alpha$ is an $\mathfrak{sl}_2$-triple of $\alpha$, then the $\mathfrak{sl}_2$-triples of $\alpha$ are exactly $ce_\alpha, h_\alpha, c^{-1}f_\alpha$ for nonzero $c \in \mathbb{C}$.
   - (iii) $S_\alpha = L_\alpha + \operatorname{span}_{\mathbb{C}}(h_\alpha) + L_{-\alpha}$ is a Lie subalgebra of $L$ isomorphic to $\mathfrak{sl}_2(\mathbb{C})$, and $S_\alpha = \operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$ for every $\mathfrak{sl}_2$-triple $e_\alpha, h_\alpha, f_\alpha$ of $\alpha$. We have $S_{-\alpha} = S_\alpha$.
5. (Killing form) For all $h, h' \in \mathfrak{t}$ and $\lambda, \mu \in \mathfrak{t}^\vee$,
   $$
   \begin{aligned}
   \operatorname{Kil}_L(h, h') &= \sum_{\beta \in \Phi} \beta(h)\beta(h'), \\
   (\lambda, \mu) &= \sum_{\beta \in \Phi} (\beta, \lambda)(\beta, \mu).
   \end{aligned}
   $$
:::

## 직관

지금까지는 근 공간 $L_\alpha$가 얼마나 큰지 알지 못했습니다. 이 정리는 근 공간이 언제나 직선이라고 말합니다. 반단순 리 대수는 $\mathfrak{t}$에 직선을 근의 개수만큼 붙인 것이고, 근의 목록을 알면 차원을 압니다.

까닭은 대각합에 있습니다. $\alpha$의 $\mathfrak{sl}_2$-삼중 $e$, $h$, $f$를 잡고, 아래에서부터 $f$, $h$, $L_\alpha$, $L_{2\alpha}$, …를 쌓은 부분공간을 봅시다. 셋이 모두 이 공간을 자기 안으로 보내므로 $h = [e, f]$는 여기서 두 사상의 교환자이고, 대각합이 $0$입니다. 한편 $h$는 $f$에서 $-2$, $h$에서 $0$, $L_{k\alpha}$에서 $2k$로 작용합니다. 아래쪽에는 $-2$ 하나뿐이므로 위쪽의 합도 $2$여야 합니다. $L_\alpha$가 $1$차원이고 $L_{2\alpha}$부터는 비어 있다는 말입니다.

아래쪽에 $L_{-\alpha}$ 전체가 아니라 $f$가 생성하는 직선만 넣은 것이 요령입니다. $L_{-\alpha}$를 다 넣으면 위아래가 대칭이 되어 대각합이 $0$이라는 말에서 얻는 것이 없습니다.

## 증명

:::idea
$\mathfrak{sl}_2$-삼중 $e, h, f$를 잡고 $f$, $h$와 모든 $L_{k\alpha}$($k \ge 1$)의 합 $M$을 본다. $M$은 $\operatorname{ad}(e)$, $\operatorname{ad}(f)$, $\operatorname{ad}(h)$로 불변이므로 $\operatorname{ad}(h)|_M$의 대각합은 $0$이다. 이것을 고윳값으로 다시 계산한다.
:::

:::hint
$[f, x]$가 $M$에 드는지는 $x \in L_\alpha$일 때만 따로 보면 된다. $[L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(h_\alpha)$를 쓴다.
:::

:::hint
(2): $\beta = c\alpha$이면 $\beta(h_\alpha) = 2c$와 $\alpha(h_\beta) = 2c^{-1}$이 모두 정수이다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "삼중의 (n)"은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], "대각합의 (n)"은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (n)이다.

**1의 증명.** $\alpha \in \Phi$라 하고 $\alpha$의 $\mathfrak{sl}_2$-삼중 $e, h, f$를 하나 잡자(삼중의 (3)). $h = h_\alpha$이다. $L_{k\alpha} \ne \{0_L\}$인 정수 $k \ge 1$ 전체의 집합을 $K$라 하자. $\alpha \ne 0$이므로 $k\alpha$는 서로 다르고 $\Phi$는 유한집합이므로 $K$는 유한집합이다. $1 \in K$이다.
$$
\begin{aligned}
M &= \operatorname{span}_{\mathbb{C}}(f) + \operatorname{span}_{\mathbb{C}}(h) \\
&\quad + \sum_{k \in K} L_{k\alpha}
\end{aligned}
$$
라 하자. 여기서 마지막 항은 부분공간의 합이다. $f \in L_{-\alpha}$, $h \in L_0$이고 $-\alpha$, $0$, $k\alpha$($k \in K$)는 서로 다르므로, 분해의 (1)에 의해 $M$은 적힌 부분공간들의 내부 직합이다.

*$M$은 세 사상으로 불변이다.* $\operatorname{ad}(h)$는 $f$를 $-2f$로, $h$를 $0_L$로, $x \in L_{k\alpha}$를 $2kx$로 보낸다. $\operatorname{ad}(e)$는 $f$를 $h$로, $h$를 $-2e \in L_\alpha$로 보내고, $x \in L_{k\alpha}$를 $L_{(k+1)\alpha}$의 원소로 보낸다(분해의 (2)). $L_{(k+1)\alpha}$는 $\{0_L\}$이거나 $M$의 항이다. $\operatorname{ad}(f)$는 $f$를 $0_L$로, $h$를 $2f$로 보낸다. $x \in L_\alpha$이면 $[f, x] \in [L_\alpha, L_{-\alpha}] = \operatorname{span}_{\mathbb{C}}(h)$이고(삼중의 (2)의 (iii)), $k \ge 2$이고 $x \in L_{k\alpha}$이면 $[f, x] \in L_{(k-1)\alpha}$이며 이것은 $\{0_L\}$이거나 $M$의 항이다.

*대각합.* $h = [e, f]$이므로 $\operatorname{ad}(h) = \operatorname{ad}(e) \circ \operatorname{ad}(f) - \operatorname{ad}(f) \circ \operatorname{ad}(e)$이고, 세 사상을 [[invariant-subspace-over-a-field|불변 부분공간]] $M$으로 제한해도 같은 등식이 성립한다. 대각합의 (3)의 (i)과 (ii)에 의해 $\operatorname{tr}(\operatorname{ad}(h)|_M) = 0$이다. 한편 대각합의 (5)의 (ii)와 (3)의 (iii)에 의해
$$
\begin{aligned}
0 &= \operatorname{tr}(\operatorname{ad}(h)|_M) \\
&= -2 + 0 + \sum_{k \in K} 2k \dim_{\mathbb{C}} L_{k\alpha}
\end{aligned}
$$
이다. 곧 $\sum_{k \in K} k \dim_{\mathbb{C}} L_{k\alpha} = 1$이다. 이 합의 항은 모두 자연수이고 $1 \in K$이므로 항은 $k = 1$의 것 하나뿐이고 $\dim_{\mathbb{C}} L_\alpha = 1$, $K = \{1\}$이다. 따라서 $k \ge 2$인 정수에서 $k\alpha \notin \Phi$이다. $k \le -2$이면 $-k\alpha \notin \Phi$이므로 분해의 (3)의 (ii)에 의해 $k\alpha \notin \Phi$이다. $0\alpha = 0 \notin \Phi$이다.

**2의 증명.** $\beta = c\alpha \in \Phi$라 하자. $\beta \ne 0$이므로 $c \ne 0$이고 $\alpha = c^{-1}\beta$이다. 삼중의 (2)의 (i)과 (5)에 의해 $\beta(h_\alpha) = 2c$와 $\alpha(h_\beta) = 2c^{-1}$은 정수이고 그 곱은 $4$이다. 따라서 $2c$는 $4$의 약수이고 $c$는 $\tfrac{1}{2}$, $1$, $2$이거나 이것의 부호를 바꾼 수이다. $c = 2$나 $c = -2$이면 $\beta$가 $\alpha$의 $2$배나 $-2$배이고, $c = \tfrac{1}{2}$이나 $c = -\tfrac{1}{2}$이면 $\alpha$가 $\beta$의 $2$배나 $-2$배이다. 둘 다 (1)에 어긋난다. 남는 것은 $c = 1$과 $c = -1$이다. 열 $\alpha, \beta$가 일차종속이면 $\alpha \ne 0$이므로 $\beta = c\alpha$인 $c \in \mathbb{C}$가 있고, 방금 보인 것에 의해 $\beta = \alpha$이거나 $\beta = -\alpha$이다.

**3의 증명.** 앞의 식은 분해의 (1)과 (1)이다. $\alpha \in \Phi$이면 $-\alpha \in \Phi$이고 $\alpha \ne -\alpha$이므로 $\Phi$는 원소가 두 개인 집합 $\{\alpha, -\alpha\}$들로 겹치지 않게 나뉜다.

**4의 증명.** (i) $f_\alpha$가 있다는 것은 삼중의 (3)이다. $L_\alpha$와 $L_{-\alpha}$는 $1$차원이고 $[e_\alpha, f_\alpha] = h_\alpha \ne 0_L$이므로 $f_\alpha \ne 0_L$이다. 따라서 두 등식이 성립한다. $[e_\alpha, cf_\alpha] = ch_\alpha$이므로 $f_\alpha$는 하나뿐이다. 분해의 (6)에 의해 $h_\alpha = \operatorname{Kil}_L(e_\alpha, f_\alpha)\, t_\alpha$이고 $h_\alpha = \tfrac{2}{(\alpha, \alpha)} t_\alpha$, $t_\alpha \ne 0_L$이므로 킬링 형식의 값이 나온다.

(ii) $[ce_\alpha, c^{-1}f_\alpha] = h_\alpha$이므로 적힌 열은 $\mathfrak{sl}_2$-삼중이다. 거꾸로 $\alpha$의 $\mathfrak{sl}_2$-삼중의 첫 항은 $0_L$이 아닌 $L_\alpha$의 원소이므로 $ce_\alpha$($c \ne 0$)이고, (i)에 의해 셋째 항은 $c^{-1}f_\alpha$이다.

(iii) (i)에 의해 $S_\alpha = \operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$이고, 삼중의 (4)에 의해 이것은 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이다. $h_{-\alpha} = -h_\alpha$이므로 $S_{-\alpha} = S_\alpha$이다.

**5의 증명.** 첫 식은 분해의 (3)의 (iii)에 (1)을 넣은 것이다. $h = t_\lambda$, $h' = t_\mu$로 두면 $\beta(t_\lambda) = (\beta, \lambda)$이므로(분해의 (5)) 둘째 식이 나온다.
:::

## 예시와 반례

:::example[차원의 식을 확인하기]
$\mathfrak{sl}_2(\mathbb{C})$에서는 $3 = 1 + 2$이고 $\mathfrak{sl}_3(\mathbb{C})$에서는 $8 = 2 + 6$입니다. $\mathfrak{sl}_2(\mathbb{C})$ 두 개의 [[direct-sum-of-lie-algebras|직합]]에서는 $6 = 2 + 4$입니다. $L = \{0_L\}$이면 $0 = 0 + 0$입니다.
:::

:::example[(5)의 식을 $\mathfrak{sl}_3(\mathbb{C})$에서 계산하기]
$\mathfrak{t}$가 대각행렬 전체이고 $h = \operatorname{diag}(1, -1, 0)$이라 합시다. 여섯 근 $\varepsilon_i - \varepsilon_j$의 $h$에서의 값은 $2$, $-2$, $1$, $-1$, $1$, $-1$이고 제곱의 합은 $4 + 4 + 1 + 1 + 1 + 1 = 12$입니다. 직접 계산한 $\operatorname{Kil}(h, h) = 6 \operatorname{tr}(hh) = 12$와 같습니다.
:::

:::counterexample[반단순이 아니면 동시 고유공간이 $1$차원이 아닐 수 있다]
기저 $d, u, v$와 괄호 $[d, u] = u$, $[d, v] = v$, $[u, v] = 0$으로 정한 $3$차원 리 대수 $L$을 봅시다. $T = \operatorname{span}_{\mathbb{C}}(d)$는 자기 자신을 중심화하는 토랄 부분대수이고, $\operatorname{ad}(d)$의 고윳값 $1$의 고유공간은 $2$차원 $\operatorname{span}_{\mathbb{C}}(u, v)$입니다. 고윳값 $-1$의 짝이 없으므로 $\mathfrak{sl}_2$-삼중을 만들 수 없고, 대각합을 쓰는 논법도 시작되지 않습니다.
:::

:::counterexample[극대가 아닌 토랄 부분대수로 나눈 경우]
$\mathfrak{sl}_3(\mathbb{C})$에서 $Z = \operatorname{diag}(1, 1, -2)$가 생성하는 토랄 부분대수 $T$로 동시 고유공간을 만들면, $Z$에서의 값이 $3$인 범함수의 공간은 $\operatorname{span}_{\mathbb{C}}(E_{1,3}, E_{2,3})$이고 $2$차원입니다. $L$이 반단순이어도 $T$가 극대가 아니면 (1)이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{C}} \mathfrak{t} = 1$이고 $L$이 반단순이면 $L$은 무엇인가?]
$\mathfrak{t}^\vee$가 $1$차원이므로 근은 모두 한 근 $\alpha$의 복소수배이고, (2)에 의해 $\Phi = \{\alpha, -\alpha\}$입니다. $\mathfrak{t} \ne \{0_L\}$이므로 $\Phi$는 공집합이 아닙니다. 따라서 $\dim_{\mathbb{C}} L = 3$이고 $L = S_\alpha$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형입니다.
:::

:::check[차원이 $4$인 반단순 복소 리 대수가 있는가?]
없습니다. $\dim_{\mathbb{C}} \mathfrak{t} + |\Phi| = 4$이고 $|\Phi|$가 짝수이므로 $\dim_{\mathbb{C}} \mathfrak{t}$는 $0$, $2$, $4$ 가운데 하나입니다. $0$이면 $L = \{0_L\}$입니다. $2$이면 $|\Phi| = 2$여서 $\Phi = \{\alpha, -\alpha\}$인데, 이것으로는 $2$차원인 $\mathfrak{t}^\vee$를 생성하지 못합니다. $4$이면 $\Phi$가 공집합이고 $\mathfrak{t}^\vee$를 생성하지 못합니다.
:::
