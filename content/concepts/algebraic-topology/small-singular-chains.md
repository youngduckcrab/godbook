---
title: 작은 특이 사슬 정리
title_en: The Theorem on Small Singular Chains
aliases: [작은 특이 사슬 정리, 국소성 원리, 작은 사슬, locality principle, small chains theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 내부들이 공간을 덮는 부분집합족이 있으면, 그 한 원소에 들어가는 단체만으로 만든 사슬로도 같은 특이 호몰로지를 얻는다. 단체마다 나눌 횟수를 정해 모든 사슬을 작은 사슬로 바꾸는 사슬 사상을 식으로 주고, 이것이 포함의 호모토피 역이라는 것을 증명한다.
requires: [module, singular-simplex-and-chain-complex, singular-subdivision, singular-homology, relative-singular-homology, diameter, interior-and-closure, chain-homotopy, lebesgue-number-lemma, geometric-sequence-limit, chain-map-and-induced-map, first-isomorphism-theorem-for-modules]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "11 The Eilenberg Steenrod axioms and the locality principle, Definition 11.2–Theorem 11.4, p. 31; 13 Proof of the Locality Principle, Lemma 13.2–Theorem 13.5, pp. 35–36"
    checked: original
    note: "출처의 Theorem 11.4 는 포함이 사슬 호모토피 동치라고 진술하고, 증명(Theorem 13.5)은 순환과 그것을 경계로 갖는 사슬마다 나눌 횟수를 잡아 호몰로지의 전사와 단사를 보인다. 이 항목은 단체마다 횟수를 정해 호모토피 역 ρ 와 사슬 호모토피 D 를 만든다."
  - ref: chen-napkin
    loc: "The long exact sequence 장, The Mayer-Vietoris sequence 절, Theorem [Open cover homology theorem]과 Remark, tex/homology/long-exact.tex:245–259; Singular homology 장, Example [Mayer-Vietoris sequence], tex/homology/singular.tex:833–848"
    checked: original
    note: "출처는 열린집합 둘인 경우를 증명 없이 적고, 이어지는 Remark 에서 열린 덮개이면 몇 개이든 성립한다고 말한다. 작은 사슬의 복합체는 singular.tex:833–848 에서 정한다."
  - ref: isabelle-hol-homology
    loc: "Simplices.thy:2492 (sufficient_iterated_singular_subdivision_exists), 2640 (small_homologous_rel_relcycle_exists)"
    checked: original
    note: "출처는 사슬마다 나눌 횟수가 있다는 것을 보이고, 상대 순환을 작은 상대 순환으로 바꾼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수이며 $X$는 위상공간이다. 특이 사슬, 면 사상 $\delta^p_q$, 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, $\operatorname{Sd}$, $T$, $T_m$과 실수의 $0$제곱의 약속은 [[singular-subdivision|특이 사슬의 세분]]의 것이다. $H_p(X; R)$는 [[singular-homology|특이 호몰로지]]의 것, $C(X, A; R)$와 $H_p(X, A; R)$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. 지름은 [[diameter|지름]]의 것, 내부 $\operatorname{Int} U$는 [[interior-and-closure|내부와 폐포]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다.

**작은 사슬.** $\mathcal{U}$가 $X$의 부분집합들의 집합족이고 그 원소들의 내부의 합집합이 $X$라 하자. $\sigma(\Delta^p) \subseteq U$인 $U \in \mathcal{U}$가 있는 특이 단체 $\sigma$를 **$\mathcal{U}$에 작은** 단체라 하고, 그런 $p$-단체들이 생성한 $C_p(X; R)$의 부분가군을 $C^{\mathcal{U}}_p(X; R)$로 쓴다. 작은 단체의 면은 작으므로 이것은 부분 사슬 복합체 $C^{\mathcal{U}}(X; R)$를 이룬다. 포함의 사슬 사상을 $j : C^{\mathcal{U}}(X; R) \to C(X; R)$로 쓴다.

**나눌 횟수.** $p \ge 0$, $\sigma \in \operatorname{Sing}_p(X)$이고 $m \ge 0$이 정수일 때 다음 조건을 생각한다.

- (가) $\Delta^p$의 공집합이 아닌 부분집합 $E$의 지름이 $\sqrt{2}\bigl(\frac{p}{p+1}\bigr)^m$ 이하이면 $\sigma(E) \subseteq U$인 $U \in \mathcal{U}$가 있다.

(가)를 만족하는 가장 작은 $m \ge 0$을 $m(\sigma)$로 쓴다. 아래 (1)에 의해 그런 $m$이 있다. $R$-준동형 $D : C_p(X; R) \to C_{p+1}(X; R)$를 $\sigma \in \operatorname{Sing}_p(X)$에서
$$
D(\sigma) = T_{m(\sigma)}(\sigma)
$$
인 것으로 두고($p < 0$이면 영 준동형), $i$를 항등 사슬 사상으로 하여
$$
\rho = i + \partial \circ D + D \circ \partial
$$
로 둔다.

다음이 성립한다.

1. (나눌 횟수) 모든 $\sigma \in \operatorname{Sing}_p(X)$에 대하여 (가)를 만족하는 $m$이 있다. $m(\sigma) = 0$인 것은 정확히 $\sigma$가 $\mathcal{U}$에 작을 때이다. $k \ge m(\sigma)$이면 $\operatorname{Sd}^k\sigma \in C^{\mathcal{U}}_p(X; R)$이다. $p \ge 1$이고 $0 \le q \le p$이면 $m(\sigma \circ \delta^p_q) \le m(\sigma)$이다.
2. (작은 사슬로 바꾸는 사슬 사상) $\rho$의 값은 모두 $C^{\mathcal{U}}(X; R)$에 들고, $\rho$를 $C(X; R) \to C^{\mathcal{U}}(X; R)$로 본 것은 사슬 사상이며
   $$
   \begin{aligned}
   &\rho \circ j = i, \\
   &j \circ \rho - i = \partial \circ D + D \circ \partial
   \end{aligned}
   $$
   이다. $p \ge 1$이고 $\sigma \in \operatorname{Sing}_p(X)$, $\tau_q = \sigma \circ \delta^p_q$이면
   $$
   \begin{aligned}
   &\rho(\sigma) = \operatorname{Sd}^{m(\sigma)}\sigma \\
   &\quad - \sum_{q=0}^{p} (-1)^q \sum_{k=m(\tau_q)}^{m(\sigma)-1} T(\operatorname{Sd}^k\tau_q)
   \end{aligned}
   $$
   이다.
3. (작은 특이 사슬 정리) $j$가 유도하는 $H_p(C^{\mathcal{U}}(X; R)) \to H_p(X; R)$는 모든 $p$에서 동형사상이고, 그 역은 $\rho$가 유도하는 준동형이다.
4. (쌍에서) $A \subseteq X$이면 $D$와 $\rho$는 $C(A; R)$의 사슬을 $C(A; R)$의 사슬로 보낸다. 몫 사슬 복합체 $C^{\mathcal{U}}(X; R) / (C^{\mathcal{U}}(X; R) \cap C(A; R))$에서 $C(X, A; R)$로 가는, $j$가 유도하는 사슬 사상은 모든 차수의 호몰로지에 동형사상을 유도한다.
5. (두 조각) $A, B \subseteq X$이고 $\operatorname{Int} A \cup \operatorname{Int} B = X$이면, 포함의 사슬 사상이 모든 차수에서 동형사상
   $$
   \begin{gathered}
   H_p\bigl(C(A; R) + C(B; R)\bigr) \\
   \to H_p(X; R), \\
   H_p\Bigl(\frac{C(A; R) + C(B; R)}{C(A; R)}\Bigr) \\
   \to H_p(X, A; R)
   \end{gathered}
   $$
   를 유도한다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $X$ a topological space.

**Small chains.** Let $\mathcal{U}$ be a family of subsets of $X$ whose interiors have union $X$. A singular simplex $\sigma$ is **$\mathcal{U}$-small** if $\sigma(\Delta^p) \subseteq U$ for some $U \in \mathcal{U}$, and $C^{\mathcal{U}}_p(X; R)$ is the submodule of $C_p(X; R)$ generated by the $\mathcal{U}$-small $p$-simplices. Faces of small simplices are small, so these form a subcomplex $C^{\mathcal{U}}(X; R)$. Write $j : C^{\mathcal{U}}(X; R) \to C(X; R)$ for the inclusion.

**The number of subdivisions.** For $p \ge 0$, $\sigma \in \operatorname{Sing}_p(X)$ and an integer $m \ge 0$ consider the condition

- (a) if $E$ is a nonempty subset of $\Delta^p$ of diameter at most $\sqrt{2}(\frac{p}{p+1})^m$, then $\sigma(E) \subseteq U$ for some $U \in \mathcal{U}$.

Let $m(\sigma)$ be the least $m \ge 0$ satisfying (a); it exists by (1) below. Let $D : C_p(X; R) \to C_{p+1}(X; R)$ be the $R$-homomorphism with $D(\sigma) = T_{m(\sigma)}(\sigma)$ for $\sigma \in \operatorname{Sing}_p(X)$ (zero for $p < 0$), and put $\rho = i + \partial \circ D + D \circ \partial$, where $i$ is the identity.

The following hold.

1. (The number of subdivisions) Some $m$ satisfies (a) for each $\sigma$. We have $m(\sigma) = 0$ if and only if $\sigma$ is $\mathcal{U}$-small. If $k \ge m(\sigma)$, then $\operatorname{Sd}^k\sigma \in C^{\mathcal{U}}_p(X; R)$. If $p \ge 1$ and $0 \le q \le p$, then $m(\sigma \circ \delta^p_q) \le m(\sigma)$.
2. (A chain map making chains small) All values of $\rho$ lie in $C^{\mathcal{U}}(X; R)$, $\rho : C(X; R) \to C^{\mathcal{U}}(X; R)$ is a chain map, $\rho \circ j = i$ and $j \circ \rho - i = \partial \circ D + D \circ \partial$. For $p \ge 1$, $\sigma \in \operatorname{Sing}_p(X)$ and $\tau_q = \sigma \circ \delta^p_q$, $\rho(\sigma) = \operatorname{Sd}^{m(\sigma)}\sigma - \sum_{q=0}^{p} (-1)^q \sum_{k=m(\tau_q)}^{m(\sigma)-1} T(\operatorname{Sd}^k\tau_q)$.
3. (Theorem on small singular chains) The homomorphism $H_p(C^{\mathcal{U}}(X; R)) \to H_p(X; R)$ induced by $j$ is an isomorphism for all $p$, with inverse induced by $\rho$.
4. (For pairs) If $A \subseteq X$, then $D$ and $\rho$ map chains of $C(A; R)$ to chains of $C(A; R)$, and the chain map from $C^{\mathcal{U}}(X; R) / (C^{\mathcal{U}}(X; R) \cap C(A; R))$ to $C(X, A; R)$ induced by $j$ induces isomorphisms on homology in all degrees.
5. (Two pieces) If $A, B \subseteq X$ and $\operatorname{Int} A \cup \operatorname{Int} B = X$, the inclusions induce isomorphisms $H_p(C(A; R) + C(B; R)) \to H_p(X; R)$ and $H_p((C(A; R) + C(B; R))/C(A; R)) \to H_p(X, A; R)$ in all degrees.
:::

## 직관

큰 단체는 어느 조각에도 들지 않으므로 사슬을 조각별로 나눌 수 없습니다. 그러나 잘게 나누면 들어갑니다. [[singular-subdivision|세분]]은 호몰로지류를 바꾸지 않으므로 처음부터 작은 단체만 써도 같은 호몰로지를 얻는다는 것이 이 정리입니다. 절제 정리와 마이어–비토리스 완전열이 모두 여기서 나옵니다.

순환 하나만 보면 간단합니다. 순환에 나오는 단체는 유한 개이므로 넉넉히 여러 번 나누면 됩니다. 그런데 몇 번이면 되는지가 단체마다 달라서, 모든 사슬을 한꺼번에 바꾸는 사슬 사상을 $\operatorname{Sd}^m$ 하나로 줄 수는 없습니다. 단체마다 횟수를 달리하면 이번에는 큰 단체와 그 면을 나눈 횟수가 맞지 않습니다. $\rho$의 식에서 둘째 줄이 그 어긋난 자리를 메우는 사슬입니다. 면 $\tau_q$를 $m(\tau_q)$번 나눈 것은 이미 작으므로, 메우는 사슬도 작습니다.

사슬 사상 $\rho$를 식으로 갖고 있으면 쓸 곳이 더 있습니다. 작은 사슬에서만 정해진 준동형을 $\rho$와 합성해 모든 사슬로 넓힐 수 있습니다. 뒤에서 코호몰로지를 다룰 때 이 일이 필요합니다.

## 증명

:::idea
(1)은 르베그 수이다. (2)는 $\partial T_m + T_m\partial = \operatorname{Sd}^m - i$를 단체 하나에 쓰고, $T_{m(\sigma)}$와 $T_{m(\tau_q)}$의 차를 보는 것이다.
:::

:::hint
$T_m - T_{m'}$을 $m' \le m$일 때 적어 보십시오. 면 $\tau_q$에서 $m' = m(\tau_q)$로 두면 어느 항이 남습니까?
:::

:::proof
이 증명에서 $r_{p,m} = \sqrt{2}\bigl(\frac{p}{p+1}\bigr)^m$으로 쓴다.

**(1).** *있다.* $\{\sigma^{-1}(\operatorname{Int} U) : U \in \mathcal{U}\}$는 $\Delta^p$의 열린 덮개이고 $\Delta^p$는 콤팩트한 거리공간이므로(특이 단체와 특이 사슬 복합체의 (1)), [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 르베그 수 $\delta > 0$이 있다. $0 \le \frac{p}{p+1} < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $r_{p,m} < \delta$인 $m$이 있다. $\Delta^p$의 공집합이 아닌 부분집합은 유계이고, 그 지름이 $r_{p,m}$ 이하이면 르베그 수 보조정리의 (3)에 의해 어떤 $\sigma^{-1}(\operatorname{Int} U)$에 든다. 그러므로 이 $m$은 (가)를 만족한다.

*$m(\sigma) = 0$.* $\Delta^p$의 지름은 $\sqrt{2}$ 이하이다(특이 사슬의 세분의 (3)의 (i)을 $\iota_p$에 쓴다). 따라서 $m = 0$일 때의 (가)는 $E = \Delta^p$에서 $\sigma$가 작다는 말이고, 거꾸로 $\sigma$가 작으면 모든 $E$에서 성립한다.

*$\operatorname{Sd}^k\sigma$.* $k \ge m(\sigma)$이고 $\lambda$가 $\operatorname{Sd}^k\iota_p$에 나오는 단체이면, 그 상의 지름은 $r_{p,k} \le r_{p,m(\sigma)}$ 이하이다(특이 사슬의 세분의 (3)의 (iii)). 그러므로 (가)에 의해 $\sigma \circ \lambda$는 작다. $\operatorname{Sd}^k\sigma = \sigma_\sharp(\operatorname{Sd}^k\iota_p)$는 이런 단체들의 일차결합이다.

*면.* $m = m(\sigma)$라 하고 $E \subseteq \Delta^{p-1}$이 공집합이 아니며 지름이 $r_{p-1,m}$ 이하라 하자. $\frac{p-1}{p} \le \frac{p}{p+1}$이므로 $r_{p-1,m} \le r_{p,m}$이다. $\delta^p_q$는 좌표 사이에 $0$을 하나 넣는 함수이므로 거리를 바꾸지 않고, $\delta^p_q(E)$의 지름은 $E$의 지름과 같다. (가)에 의해 $(\sigma \circ \delta^p_q)(E) = \sigma(\delta^p_q(E)) \subseteq U$인 $U$가 있다. 그러므로 $m$은 $\sigma \circ \delta^p_q$에 대한 (가)를 만족한다.

**(2).** $p = 0$이면 $\sigma$의 상은 한 점이고 $\operatorname{Int} U$들이 $X$를 덮으므로 $\sigma$는 작다. 따라서 $m(\sigma) = 0$, $D(\sigma) = 0$, $\rho(\sigma) = \sigma$이다.

$p \ge 1$이라 하고 $m = m(\sigma)$로 쓰자. 특이 사슬의 세분의 (2)에 의해 $\partial T_m\sigma = \operatorname{Sd}^m\sigma - \sigma - T_m(\partial\sigma)$이므로
$$
\begin{aligned}
\rho(\sigma) &= \sigma + \partial T_m\sigma + D(\partial\sigma) \\
&= \operatorname{Sd}^m\sigma \\
&\quad - \sum_{q=0}^{p}(-1)^q\bigl(T_m\tau_q - T_{m(\tau_q)}\tau_q\bigr)
\end{aligned}
$$
이다. $m(\tau_q) \le m$이므로 괄호 안은 $\sum_{k=m(\tau_q)}^{m-1} T(\operatorname{Sd}^k\tau_q)$이고 진술의 식을 얻는다. (1)에 의해 $\operatorname{Sd}^m\sigma$와 $k \ge m(\tau_q)$인 $\operatorname{Sd}^k\tau_q$는 작은 단체들의 일차결합이다. 작은 단체 $\lambda$의 상이 $U$에 들면 특이 사슬의 세분의 (4)에 의해 $T\lambda \in C(U; R)$이므로 $T$는 작은 사슬을 작은 사슬로 보낸다. 그러므로 $\rho(\sigma) \in C^{\mathcal{U}}_p(X; R)$이다.

$\partial\rho = \partial + \partial D\partial = \rho\partial$이므로 $\rho$는 사슬 사상이다. $\sigma$가 작으면 (1)에 의해 $m(\sigma) = 0$이고 모든 $m(\tau_q) = 0$이므로 $\rho(\sigma) = \operatorname{Sd}^0\sigma = \sigma$이다. 곧 $\rho \circ j = i$이다. 남은 등식은 $\rho$의 정의이다.

**(3).** (2)에 의해 $D$는 $i$에서 $j \circ \rho$로의 사슬 호모토피이다. 사슬 호모토피의 (1)의 (i)과 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (3)에 의해 $j$와 $\rho$가 유도하는 준동형은 서로의 역이다.

**(4).** $\sigma(\Delta^p) \subseteq A$이면 특이 사슬의 세분의 (4)에 의해 $D(\sigma) \in C_{p+1}(A; R)$이다. $C(A; R)$는 부분 사슬 복합체이므로 $\rho$도 $C(A; R)$의 사슬을 $C(A; R)$로 보낸다. 그러므로 $\rho$는 $C(X, A; R)$에서 $C^{\mathcal{U}}(X; R)/(C^{\mathcal{U}}(X; R) \cap C(A; R))$로 가는 사슬 사상 $\bar\rho$를, $D$는 $C(X, A; R)$의 준동형 $\bar{D}$를 유도한다([[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)). $j$가 유도하는 것을 $\bar{j}$라 하면 $\bar\rho \circ \bar{j} = i$이고 $\bar{j} \circ \bar\rho - i = \partial\bar{D} + \bar{D}\partial$이므로 (3)에서와 같다.

**(5).** $\mathcal{U} = \{A, B\}$로 두면 작은 단체는 상이 $A$나 $B$에 드는 단체이므로 $C^{\mathcal{U}}(X; R) = C(A; R) + C(B; R)$이고, 이것은 $C(A; R)$를 품는다. (3)과 (4)를 쓴다.
:::

## 예시와 반례

:::example[구간의 1-단체 하나]
$X = [0, 1]$, $\mathcal{U} = \{[0, \tfrac{2}{3}), (\tfrac{1}{3}, 1]\}$이고 $\sigma$가 아핀 단체 $[0, 1]$이라 합시다. $\sigma(t) = t_1$이고 $\Delta^1$의 두 점의 거리는 $t_1$의 차의 $\sqrt{2}$배이므로, (가)는 길이가 $2^{-m}$ 이하인 구간에 든 집합이 모두 $\mathcal{U}$의 한 원소에 든다는 말입니다. $m = 1$이면 $[\tfrac{1}{4}, \tfrac{3}{4}]$이 어느 쪽에도 들지 않고, $m = 2$이면 성립합니다. 따라서 $m(\sigma) = 2$입니다. 두 면은 점이어서 $T$의 값이 $0$이므로
$$
\begin{aligned}
\rho(\sigma) &= \operatorname{Sd}^2\sigma \\
&= [\tfrac{3}{4}, 1] - [\tfrac{3}{4}, \tfrac{1}{2}] \\
&\quad - [\tfrac{1}{4}, 0] + [\tfrac{1}{4}, \tfrac{1}{2}]
\end{aligned}
$$
입니다. 사실 $\operatorname{Sd}\sigma = [\tfrac{1}{2}, 1] - [\tfrac{1}{2}, 0]$이 이미 작습니다. $m(\sigma)$는 작아지는 데 드는 가장 적은 횟수가 아니라, 면에서 커지지 않도록 넉넉히 정한 횟수입니다.
:::

:::counterexample[작아질 때까지의 횟수로 정하면]
$m(\sigma)$를 "$\operatorname{Sd}^m\sigma$가 작은 사슬이 되는 가장 작은 $m$"으로 정하면 면에서 커질 수 있습니다. $X = [0, 1]$, $\mathcal{U} = \{[0, \tfrac{2}{5}), (\tfrac{1}{5}, \tfrac{4}{5}), (\tfrac{3}{5}, 1]\}$이고 $\sigma = [0, 0, 1]$이라 합시다. $\partial\sigma = [0, 1] - [0, 1] + [0, 0] = [0, 0]$이고 $\operatorname{Sd}[0, 0] = 0$이므로 $\operatorname{Sd}\sigma = 0$입니다. 그러면 $\sigma$의 횟수는 $1$입니다. 그런데 면 $[0, 1]$에서는 $\operatorname{Sd}[0, 1] = [\tfrac{1}{2}, 1] - [\tfrac{1}{2}, 0]$이 작은 사슬이 아니므로 횟수가 $2$ 이상입니다. 서로 지워지는 단체가 있어서 생기는 일이고, 조건 (가)는 사슬이 아니라 $\sigma$ 자신을 보므로 이런 일이 없습니다.
:::

:::counterexample[내부가 덮지 않을 때]
$X = [0, 1]$을 $\mathcal{U} = \{\{0\}, (0, 1]\}$로 덮으면 $\{0\}$의 내부는 공집합이어서 내부들의 합집합은 $X$가 아닙니다. 상이 $\{0\}$이나 $(0, 1]$에 드는 단체만으로는 점 $0$과 점 $1$을 잇는 사슬을 만들 수 없습니다. 작은 사슬의 $0$차 호몰로지는 $R \oplus R$와 동형이고 $H_0(X; R) \cong R$이므로 (3)이 성립하지 않습니다.
:::

## 확인 질문

:::check[횟수 하나로 충분한가?]
$X = \mathbb{R}$, $\mathcal{U} = \{(a, a + 1) : a \in \mathbb{R}\}$일 때, 모든 $1$-단체 $\sigma$에서 $\operatorname{Sd}^m\sigma$가 작은 사슬이 되는 $m$이 있습니까?

---

없습니다. 자연수 $n$에 대하여 $\sigma_n = [0, n]$이면 $\operatorname{Sd}^m\sigma_n$에 나오는 단체의 상은 길이가 $n/2^m$인 구간이고, $n \ge 2^m$이면 길이가 $1$ 이상이어서 길이 $1$인 열린구간에 들지 않습니다. 그래서 단체마다 다른 $m(\sigma)$가 필요합니다.
:::

:::check[덮개가 {X}일 때]
$\mathcal{U} = \{X\}$이면 $D$와 $\rho$는 무엇입니까?

---

모든 단체가 작으므로 모든 $m(\sigma) = 0$이고 $D = 0$, $\rho$는 항등입니다.
:::
