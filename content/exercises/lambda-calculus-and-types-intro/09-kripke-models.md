---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Soundness of Natural Deduction, content/intuitionistic-logic/soundness-completeness/soundness-nd.tex:143–151 — 문제 '부정을 가정한 논리합의 분배'와 같은 발상(가정이 논리합인 조건문을 두 조건문의 논리합으로 나누는 논리식이 도출되지 않음을 보인다. 거기서는 가정이 부정이 아닌 논리식이다)"
  - ref: open-logic-project-text
    loc: "The Completeness Theorem, content/intuitionistic-logic/soundness-completeness/completeness-thm.tex:30–34 — 문제 '논리합을 나머지 연결사로 나타내기'와 같은 발상(거기서는 조건문이 논리합과 논리곱으로 정의되지 않음을 보인다)"
  - ref: open-logic-project-text
    loc: "The Completeness Theorem, content/intuitionistic-logic/soundness-completeness/completeness-thm.tex:36–41 — 문제 '두 모형을 뿌리로 잇기'와 같은 방법(두 반례 모형을 이어 논리합 성질을 보인다. 거기서는 가정이 없다)"
added: 2026-12-30
---

:::exercise[다시 만나는 두 갈래]
$p$와 $q$는 서로 다른 명제 변수이다. $W = \{0, 1, 2, 3\}$에 $0$이 모든 세계의 아래에, $3$이 모든 세계의 위에 있고 $1$과 $2$는 비교 가능하지 않은 부분순서를 준다. $V(p) = \{1, 3\}$, $V(q) = \{2, 3\}$이고 나머지 명제 변수에서 $V$의 값은 $\emptyset$이다.

1. 이것이 크립키 모형임을 확인하고, $(p \to q)$, $(q \to p)$, $\neg p$, $\neg\neg p$가 참인 세계를 각각 모두 구하라.
2. 크립키 모형 $(W', \preceq, V')$에 $W'$의 모든 원소의 위에 있는 세계 $m$이 있으면, 모든 세계 $w$와 모든 논리식 $A$에서 $w \Vdash (\neg A \lor \neg\neg A)$임을 보여라.
3. $\Gamma = \{(\neg A \lor \neg\neg A) : A \in \mathrm{Frm}\}$일 때 $\Gamma \nvdash_{\mathrm i} ((p \to q) \lor (q \to p))$임을 보여라.
:::

:::solution
[[kripke-model|크립키 모형]]의 진술을 "모형의 (1)"처럼 인용한다.

**1.** $1$의 위에 있는 세계는 $1$, $3$이고 $2$의 위에 있는 세계는 $2$, $3$이다. $\{1, 3\}$, $\{2, 3\}$, $\emptyset$은 위로 닫혀 있으므로 크립키 모형이다.

- $(p \to q)$: $p$가 참이고 $q$가 참이 아닌 세계는 $1$뿐이다. 모형의 (1)(iv)에 의해 $1$이 위에 있는 세계 $0$, $1$에서 참이 아니고 $2$, $3$에서 참이다.
- $(q \to p)$: 같은 방법으로 $1$, $3$에서 참이고 $0$, $2$에서 참이 아니다.
- $\neg p$: 모든 세계의 위에 $p$가 참인 $3$이 있으므로 참인 세계가 없다.
- $\neg\neg p$: $\neg p$가 참인 세계가 없으므로 모든 세계에서 참이다.

**2.** $m \Vdash A$이면, $w$의 위에 있는 모든 세계 $u$의 위에 $A$가 참인 $m$이 있으므로 모형의 (4)(ii)에 의해 $w \Vdash \neg\neg A$이다. $m \nVdash A$이면 $A$가 참인 세계가 없다. $u \Vdash A$라면 $u \preceq m$과 단조성(모형의 (2))에서 $m \Vdash A$가 되기 때문이다. 그래서 $w \Vdash \neg A$이다. 어느 쪽이든 $w \Vdash (\neg A \lor \neg\neg A)$이다.

**3.** 1의 모형에는 모든 세계의 위에 있는 $3$이 있으므로 2에 의해 $0 \Vdash \Gamma$이다. 그런데 1에 의해 $0 \nVdash (p \to q)$이고 $0 \nVdash (q \to p)$이므로 $0 \nVdash ((p \to q) \lor (q \to p))$이다. [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 도출되지 않는다.

갈라지지 않는 모형에서는 두 논리식이 모두 참이다. 갈라졌다가 다시 만나는 모형은 둘을 구별한다.
:::

:::exercise[부정을 가정한 논리합의 분배]
$p$, $q$, $r$이 서로 다른 명제 변수일 때
$$
\begin{aligned}
H = {} &(\neg p \to (q \lor r)) \\
&\to \bigl((\neg p \to q) \lor (\neg p \to r)\bigr)
\end{aligned}
$$
로 두자.

1. $H$가 항진식임을 보여라.
2. $\nvdash_{\mathrm i} H$임을 보여라.
:::

:::solution
**1.** 할당 $v$가 $(\neg p \to (q \lor r))$를 만족한다고 하자. $v \models p$이면 $v \not\models \neg p$이므로 $v \models (\neg p \to q)$이다. $v \not\models p$이면 $v \models (q \lor r)$이므로 $v \models q$이거나 $v \models r$이고, 따라서 $v \models (\neg p \to q)$이거나 $v \models (\neg p \to r)$이다([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)).

**2.** 참이 아니게 할 세계를 $0$이라 하자. $0 \nVdash (\neg p \to q)$이려면 $\neg p$가 참이고 $q$가 참이 아닌 세계가 $0$의 위에 있어야 하고, $r$ 쪽도 마찬가지이다. 한편 $\neg p$가 참인 세계에서는 $q$나 $r$이 참이어야 한다. $0$ 자신에서 $\neg p$가 참이면 $0$에서 $q$나 $r$이 참이 되어 버리므로, $p$가 참인 세계도 위에 하나 둔다.

$W = \{0, 1, 2, 3\}$에서 $0$이 나머지 셋의 아래에 있고 $1$, $2$, $3$은 서로 비교 가능하지 않다고 하자. $V(q) = \{1\}$, $V(r) = \{2\}$, $V(p) = \{3\}$이고 나머지 명제 변수에서 $V$의 값은 $\emptyset$이다. $1$, $2$, $3$의 위에는 각각 자기 자신뿐이므로 $V$의 값은 위로 닫혀 있다.

[[kripke-model|크립키 모형]]의 (1)(v)에 의해 $\neg p$가 참인 세계는 $1$과 $2$이다. $0$은 위에 $3$이 있어 아니다. $1 \Vdash q$이고 $2 \Vdash r$이므로 $\neg p$가 참인 두 세계에서 $(q \lor r)$가 참이고, 따라서 $0 \Vdash (\neg p \to (q \lor r))$이다. 그런데 $2 \Vdash \neg p$이고 $2 \nVdash q$이므로 $0 \nVdash (\neg p \to q)$이고, $1 \Vdash \neg p$이고 $1 \nVdash r$이므로 $0 \nVdash (\neg p \to r)$이다. 그러므로 $0 \nVdash H$이고, [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 $\nvdash_{\mathrm i} H$이다.
:::

:::exercise[이중부정 제거의 Φ-세계]
$p$가 명제 변수이고 $D = (\neg\neg p \to p)$, $\Phi = \operatorname{Sub}[\{D\}]$이다.

1. Φ-세계를 모두 구하라.
2. 모형 $\mathcal{K}_\Phi$의 순서를 적고, $D$가 참이 아닌 세계를 모두 구하라.
:::

:::solution
$\Phi = \{p, \neg p, \neg\neg p, D\}$이고 부분집합은 16개이다. $\Phi$에는 논리합이 없으므로 [[prime-sets-of-formulas|Φ-세계]]의 조건은 (무모순)과 (닫힘) 둘이다.

**1.** *후보를 줄인다.* 다음 도출이 있다.

- $p \vdash_{\mathrm i} \neg\neg p$이고 $p \vdash_{\mathrm i} D$이다([[intuitionistic-laws-of-negation|부정의 법칙]]의 (2)(i), (7)(ii)).
- $\neg p \vdash_{\mathrm i} D$이다. $\neg p$와 $\neg\neg p$에서 $\bot$이, 따라서 $p$가 도출되기 때문이다.
- $\neg\neg p, D \vdash_{\mathrm i} p$이다.
- $\neg p$는 $p$와도 $\neg\neg p$와도 함께 $\bot$을 준다.

$\Delta$를 Φ-세계라 하자. $p \in \Delta$이면 $\neg\neg p, D \in \Delta$이고 $\neg p \notin \Delta$이므로 $\Delta = \{p, \neg\neg p, D\}$이다. $\neg p \in \Delta$이면 $D \in \Delta$이고 $p, \neg\neg p \notin \Delta$이므로 $\Delta = \{\neg p, D\}$이다. 둘 다 없으면 $\Delta \subseteq \{\neg\neg p, D\}$이고, 두 원소를 모두 가지면 $p \in \Delta$여야 하므로 $\Delta$는 $\emptyset$, $\{\neg\neg p\}$, $\{D\}$ 가운데 하나이다.

*다섯이 모두 Φ-세계이다.* 각 집합이 참이면서 $\Phi$의 나머지 원소가 참이 아닌 세계가 있으면, [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 나머지 원소와 $\bot$이 도출되지 않으므로 (무모순)과 (닫힘)이 성립한다. 나머지 원소마다 다른 세계를 써도 된다. 세계가 하나인 모형에서 $p$가 참인 것을 $a$, 참이 아닌 것을 $b$라 하고, $W = \{0, 1\}$, $0 \preceq 1$, $V(p) = \{1\}$인 모형의 세계 $0$을 $c$라 하자(나머지 명제 변수에서 $V$의 값은 $\emptyset$이다). $a$에서는 $p$, $\neg\neg p$, $D$만, $b$에서는 $\neg p$, $D$만 참이다. $c$에서는 $0 \Vdash \neg\neg p$이고 $0 \nVdash p$이므로 $\neg\neg p$만 참이다.

- $\{p, \neg\neg p, D\}$는 $a$가, $\{\neg p, D\}$는 $b$가, $\{\neg\neg p\}$는 $c$가 보여 준다.
- $\{D\}$에서는 $a$가 $\neg p$를, $b$가 $p$와 $\neg\neg p$를 막는다.
- $\emptyset$에서는 $a$가 $\neg p$를, $b$가 $p$와 $\neg\neg p$를, $c$가 $D$를 막는다.

그러므로 Φ-세계는 정확히 다섯이다.

**2.** $\mathcal{K}_\Phi$의 순서는 포함이다. $\emptyset$이 모든 세계의 아래에 있다. $\{\neg\neg p\}$의 위에는 자신과 $\{p, \neg\neg p, D\}$가 있고, $\{D\}$의 위에는 자신과 $\{p, \neg\neg p, D\}$, $\{\neg p, D\}$가 있다. $\{p, \neg\neg p, D\}$와 $\{\neg p, D\}$의 위에는 자신뿐이다.

[[finite-kripke-completeness|유한 완전성]]의 (1)에 의해 $D$가 참인 세계는 $D$를 원소로 갖는 세계이다. 그래서 참이 아닌 세계는 $\emptyset$과 $\{\neg\neg p\}$ 둘이다.

$\{\neg\neg p\}$의 위에 있는 두 세계만 남기면([[kripke-model|크립키 모형]]의 (5)) 세계 둘을 위아래로 놓은 모형이 된다. 정리가 만드는 모형 안에 손으로 찾은 작은 반례 모형이 들어 있다.
:::

:::exercise[논리합을 나머지 연결사로 나타내기]
$p$와 $q$는 서로 다른 명제 변수이다. $W = \{0, 1, 2\}$에서 $0$이 $1$과 $2$의 아래에 있고 $1$과 $2$는 비교 가능하지 않으며, $V(p) = \{1\}$, $V(q) = \{2\}$이고 나머지 명제 변수에서 $V$의 값은 $\emptyset$인 크립키 모형을 생각한다.

1. $\lor$가 나오지 않는 논리식 $A$에서 $1 \Vdash A$이고 $2 \Vdash A$이면 $0 \Vdash A$임을 보여라.
2. $A \vdash_{\mathrm i} (p \lor q)$이고 $(p \lor q) \vdash_{\mathrm i} A$이면서 $\lor$가 나오지 않는 논리식 $A$는 없음을 보여라.
3. $\vdash_{\mathrm i}$를 $\vdash$로 바꾸면 그런 $A$가 있음을 보여라.
:::

:::solution
[[kripke-model|크립키 모형]]의 진술을 "모형의 (1)"처럼 인용한다.

**1.** [[propositional-formula|논리식]]의 (2)의 귀납법을 쓴다. $\lor$가 나오지 않는 $A$만 보면 된다.

- $A$가 원자 논리식이면 $1$과 $2$에서 함께 참일 수 없다. $\bot$은 어느 세계에서도 참이 아니고, $p$는 $2$에서, $q$는 $1$에서, 나머지 명제 변수는 둘 다에서 참이 아니다.
- $A = (B \land C)$: $1$과 $2$에서 $B$와 $C$가 모두 참이므로 귀납 가정에 의해 $0$에서도 그렇다.
- $A = \neg B$: $1 \nVdash B$이고 $2 \nVdash B$이다. $0 \Vdash B$라면 단조성(모형의 (2))에 의해 $1 \Vdash B$가 되므로 $0 \nVdash B$이다. $0$의 위의 어느 세계에서도 $B$가 참이 아니므로 $0 \Vdash \neg B$이다.
- $A = (B \to C)$: $0$의 위에 있고 $B$가 참인 세계 $u$에서 $C$가 참임을 보인다. $u$가 $1$이나 $2$이면 $u \Vdash (B \to C)$에서 나온다. $u = 0$이면 단조성에 의해 $1$과 $2$에서 $B$가 참이고, 따라서 $C$도 참이다. $C$에 대한 귀납 가정에 의해 $0 \Vdash C$이다.

**2.** 그런 $A$가 있다고 하자. $1 \Vdash p$, $2 \Vdash q$이므로 $1$과 $2$에서 $(p \lor q)$가 참이고, [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 $A$도 참이다. 1에 의해 $0 \Vdash A$이고, 다시 건전성에 의해 $0 \Vdash (p \lor q)$이다. 그러나 $0 \nVdash p$이고 $0 \nVdash q$이다. 모순이다.

**3.** $A = (\neg p \to q)$이다. $A$를 만족하는 할당은 정확히 $p$나 $q$를 만족하는 할당이므로 $A$와 $(p \lor q)$는 서로의 논리적 귀결이고, [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (3)에 의해 고전 논리에서 서로 도출된다. 위의 모형에서 $\neg p$가 참인 세계는 $2$뿐이고 거기서 $q$가 참이므로 $0 \Vdash (\neg p \to q)$이다. $0$에서 $(p \lor q)$는 참이 아니므로, 직관주의로 깨지는 것은 $(\neg p \to q)$에서 $(p \lor q)$로 가는 쪽이다.
:::

:::exercise[두 모형을 뿌리로 잇기]
$A$, $B$, $C$는 논리식이다.

1. $\neg C \vdash_{\mathrm i} (A \lor B)$이면 $\neg C \vdash_{\mathrm i} A$이거나 $\neg C \vdash_{\mathrm i} B$임을 보여라.
2. 1에서 $\vdash_{\mathrm i} (A \lor B)$이면 $\vdash_{\mathrm i} A$이거나 $\vdash_{\mathrm i} B$라는 것을 이끌어 내라.
3. 1의 가정 $\neg C$를 $(p \lor q)$로 바꾸면 거짓이 됨을 보여라. $p$와 $q$는 서로 다른 명제 변수이다.
:::

:::solution
[[kripke-model|크립키 모형]]의 진술을 "모형의 (1)"처럼 인용한다.

**1.** 대우를 보인다. $\neg C \nvdash_{\mathrm i} A$이고 $\neg C \nvdash_{\mathrm i} B$라 하자. [[finite-kripke-completeness|유한 완전성]]의 (2)에 의해 크립키 모형 $\mathcal{K}_1$, $\mathcal{K}_2$와 그 세계 $w_1$, $w_2$로서
$$
\begin{gathered}
w_1 \Vdash \neg C, \quad w_1 \nVdash A, \\
w_2 \Vdash \neg C, \quad w_2 \nVdash B
\end{gathered}
$$
인 것이 있다. 모형의 (5)에 의해 $w_i$의 위에 있는 세계만 남겨도 이 성질이 유지되므로, $\mathcal{K}_i = (W_i, \preceq_i, V_i)$의 모든 세계가 $w_i$의 위에 있다고 해도 된다.

*잇기.* 새 세계 $o = (0, 0)$을 두고
$$
\begin{aligned}
W = \{o\} &\cup (\{1\} \times W_1) \\
&\cup (\{2\} \times W_2)
\end{aligned}
$$
라 하자. $o$는 모든 세계의 아래에 있고, $(i, u) \preceq (j, u')$인 것은 정확히 $i = j$이고 $u \preceq_i u'$일 때로 정한다($i, j \in \{1, 2\}$). 이것은 부분순서이다. $V(p) = (\{1\} \times V_1(p)) \cup (\{2\} \times V_2(p))$로 두면 위로 닫혀 있으므로 $(W, \preceq, V)$는 크립키 모형이다.

*안쪽의 참은 그대로이다.* $(i, u)$의 위에 있는 세계는 정확히 $u \preceq_i u'$인 $(i, u')$들이다. 그래서 $(i, u)$에서의 참의 조건(모형의 (1))은 $\mathcal{K}_i$의 $u$에서의 조건과 같은 꼴이고, 논리식에 대한 귀납법으로 모든 논리식 $E$에서 $(i, u) \Vdash E$인 것은 정확히 $\mathcal{K}_i, u \Vdash E$일 때이다.

*뿌리에서의 참.* $W_i$의 모든 세계는 $w_i$의 위에 있고 $w_i \Vdash \neg C$이므로 $C$가 참인 $(i, u)$는 없다. $o \Vdash C$라면 단조성(모형의 (2))에 의해 $(1, w_1) \Vdash C$가 되므로 $o \nVdash C$이다. 따라서 $o \Vdash \neg C$이다. 또 $o \Vdash A$라면 $(1, w_1) \Vdash A$이고, $o \Vdash B$라면 $(2, w_2) \Vdash B$이므로 둘 다 아니다. 그래서 $o \nVdash (A \lor B)$이고, [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 $\neg C \nvdash_{\mathrm i} (A \lor B)$이다.

**2.** $C = \bot$으로 둔다. $\vdash_{\mathrm i} (A \lor B)$이면 단조에 의해 $\neg\bot \vdash_{\mathrm i} (A \lor B)$이고, 1에 의해 $\neg\bot \vdash_{\mathrm i} A$이거나 $\neg\bot \vdash_{\mathrm i} B$이다. [[intuitionistic-laws-of-negation|부정의 법칙]]의 (2)(iii)에 의해 $\vdash_{\mathrm i} \neg\bot$이므로 추이([[intuitionistic-natural-deduction|직관주의 자연연역]]의 (3)(iii))에 의해 $\vdash_{\mathrm i} A$이거나 $\vdash_{\mathrm i} B$이다. 8단원에서 도출에 대한 귀납법으로 얻은 논리합 성질을 모형으로 다시 얻었다.

**3.** $A = p$, $B = q$로 둔다. $(p \lor q) \vdash_{\mathrm i} (p \lor q)$이다. 세계가 하나이고 $q$만 참인 모형에서 $(p \lor q)$는 참이고 $p$는 참이 아니므로 건전성에 의해 $(p \lor q) \nvdash_{\mathrm i} p$이다. $p$만 참인 모형으로 $(p \lor q) \nvdash_{\mathrm i} q$이다. 1의 증명에서 뿌리에 가정이 참이라는 것을 보일 때 가정이 부정이라는 것을 썼다. $(p \lor q)$는 두 모형을 이으면 뿌리에서 참이 아니게 된다.

1은 $\neg C$에서 도출된다는 두 사실 사이의 관계이다. 이것을 논리식 하나로 옮겨 적은 $(\neg C \to (A \lor B)) \to ((\neg C \to A) \lor (\neg C \to B))$는 문제 "부정을 가정한 논리합의 분배"의 2에서 보았듯이 도출되지 않을 수 있다.
:::

:::exercise[퍼스의 법칙 곁에 있는 두 논리식]
$p$와 $q$는 서로 다른 명제 변수이고 $P = ((p \to q) \to p) \to p$이다. 다음 두 논리식은 모두 항진식이다. 직관주의로 도출되는지 정하고, 도출되면 그 유형을 갖는 상수 없는 닫힌 항을, 도출되지 않으면 참이 아닌 세계가 있는 크립키 모형을 적어라.

1. $(P \to q) \to q$
2. $((p \to q) \to q) \to (q \to p) \to p$
:::

:::solution
두 논리식에는 명제 변수와 조건문만 나오므로 [[implicational-fragment-of-intuitionistic-logic|조건문만 쓰는 직관주의 논리]]의 (4)를 쓸 수 있다. 곧 직관주의로 도출되는 것은 정확히 그 유형을 갖는 상수 없는 닫힌 항이 있을 때이고, 또 정확히 모든 크립키 모형의 모든 세계에서 참일 때이다.

**1.** 도출된다. $f$의 유형이 $P \to q$라 하자. $q$를 얻으려면 $P$의 항을 하나 만들어 $f$에 주면 된다. $g$의 유형이 $(p \to q) \to p$일 때 $p$를 얻으려면 $p \to q$의 항이 필요하다. $x$의 유형이 $p$일 때, 인수를 버리고 $x$를 내는 함수는 유형 $P$를 가지므로 그것을 다시 $f$에 주면 $q$를 얻는다. 이것을 적으면
$$\lambda\bigl(v_0(\lambda(v_0(\lambda(v_2(\lambda v_1)))))\bigr)$$
이다. [[simply-typed-lambda-terms|단순 유형]]의 (1)로 확인한다. $G = (p \to q) \to p$, $H = P \to q$로 두면 $P = (G \to p)$이다.

- $\langle G, p, G, H \rangle \vdash v_1 : p$이므로 $\langle p, G, H \rangle \vdash \lambda v_1 : P$이다.
- $\langle p, G, H \rangle$에서 $v_2$의 유형은 $H = P \to q$이므로 $\langle p, G, H \rangle \vdash v_2(\lambda v_1) : q$이고, $\langle G, H \rangle \vdash \lambda(v_2(\lambda v_1)) : p \to q$이다.
- $\langle G, H \rangle$에서 $v_0$의 유형은 $G$이므로 $v_0(\lambda(v_2(\lambda v_1)))$의 유형은 $p$이고, $\langle H \rangle$에서 이것을 추상화한 항의 유형은 $G \to p = P$이다.
- $\langle H \rangle$에서 $v_0$을 이 항에 적용하면 유형이 $q$이고, 한 번 더 추상화하면 $\varepsilon$에서 유형 $H \to q$, 곧 $(P \to q) \to q$를 갖는다.

**2.** 도출되지 않는다. $W = \{0, 1\}$, $0 \preceq 1$, $V(p) = \{1\}$이고 $q$를 비롯한 나머지 명제 변수에서 $V$의 값이 $\emptyset$인 모형을 잡는다. [[kripke-model|크립키 모형]]의 (1)(iv)를 쓴다.

- $1 \Vdash p$이고 $1 \nVdash q$이므로 $(p \to q)$는 $0$과 $1$에서 모두 참이 아니다. 따라서 $0 \Vdash ((p \to q) \to q)$이다.
- $q$가 참인 세계가 없으므로 $0 \Vdash (q \to p)$이다.
- $0 \nVdash p$이다.

그래서 $0$에서 두 가정이 참이고 결론이 참이 아니므로 논리식은 $0$에서 참이 아니다. (4)에 의해 이 유형을 갖는 상수 없는 닫힌 항도 없다.

퍼스의 법칙 $P$ 자체는 같은 항목의 (6)에 의해 도출되지 않는다. 그러나 $P$에서 $q$를 얻을 수 있다는 가정이 있으면 $q$를 얻는다. $q$를 모두 $\bot$으로 바꾸면 1의 논리식은 $((p \to \bot) \to p) \to p$의 이중부정과 같은 뜻이 된다([[intuitionistic-laws-of-negation|부정의 법칙]]의 (1)). 고전 논리의 정리에 이중부정을 붙이면 직관주의로 도출된다는 [[glivenko-theorem-for-propositional-logic|글리벤코의 정리]]와 어울리는 결과이다.
:::
