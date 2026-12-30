---
title: 크립키 모형에 대한 건전성
title_en: Soundness for Kripke Models
aliases: [직관주의 논리의 건전성 정리, 크립키 반례 모형, soundness of intuitionistic logic, Kripke countermodel]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "직관주의로 도출되는 논리식은 가정이 모두 참인 모든 크립키 모형의 모든 세계에서 참이다. 그래서 세계가 둘이나 셋인 모형 하나로 배중률, 이중부정 제거, 퍼스의 법칙, 대우의 역, 드 모르간의 법칙 하나가 직관주의로 도출되지 않는다는 것을 보일 수 있다. 순서가 전순서인 모형에서는 언제나 참인 논리식도 함께 적는다."
requires: [kripke-model, intuitionistic-natural-deduction, propositional-formula, partial-order, natural-deduction-propositional, intuitionistic-laws-of-negation]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Soundness of Natural Deduction 절(intuitionistic logic), 건전성 정리와 증명, content/intuitionistic-logic/soundness-completeness/soundness-nd.tex:18–134, 연습문제, 같은 파일:136–151; The Completeness Theorem 절의 셋째 연습문제, content/intuitionistic-logic/soundness-completeness/completeness-thm.tex:43–46; Intuitionistic Logic 절(beyond first-order logic)의 마지막 문단, content/first-order-logic/beyond/intuitionistic-logic.tex:220–222"
    checked: original
    note: "출처는 귀납의 각 경우를 도출의 마지막 규칙으로 나누고, ¬I 와 ¬E 의 경우를 연습으로 남긴다. 이 항목은 아홉 꼴을 모두 적었다. (3)(vii)은 출처의 연습문제의 첫째 식이고, (3)(viii)은 beyond/intuitionistic-logic.tex 가 반례가 되는 모형을 만들어 보라고 하는 식이다. (4)(ii)는 순서가 선형인 모형에 관한 출처의 연습문제이다."
  - ref: selinger-lambda-calculus
    loc: "6.11절 Classical logic vs. intuitionistic logic, p.68–70(배중률, 귀류법, 퍼스의 법칙이 직관주의로 도출되지 않는다는 서술)"
    checked: original
    note: "(3)의 (i)–(iii)이 출처가 직관주의 논리에서 성립하지 않는다고 적은 것에 해당한다. 출처는 배중률에 비형식적인 설명을 주고, 이 항목은 세 가지 모두 크립키 모형으로 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\mathrm{Der}_{\mathrm i}$와 $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이며, 크립키 모형, 세계, $w \Vdash A$, $\Gamma \Vdash A$는 [[kripke-model|크립키 모형]]의 것이다. $A$, $B$는 논리식이고 $\Gamma \subseteq \mathrm{Frm}$이며, $p$, $q$는 서로 다른 명제 변수이다.

1. (판단의 건전성) $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$이면 $\Gamma_0 \Vdash A$이다.
2. (건전성) $\Gamma \vdash_{\mathrm i} A$이면 $\Gamma \Vdash A$이다. 곧 $w \Vdash \Gamma$이고 $w \nVdash A$인 크립키 모형의 세계 $w$가 하나라도 있으면 $\Gamma \nvdash_{\mathrm i} A$이다.
3. (도출되지 않는 논리식) 다음 논리식은 어느 것도 직관주의로 도출되지 않는다. (i)–(v)는 세계가 둘인 모형에, (vi)–(viii)은 세계가 셋인 모형에 참이 아닌 세계가 있다.
   - (i) $(p \lor \neg p)$
   - (ii) $(\neg\neg p \to p)$
   - (iii) $(((p \to q) \to p) \to p)$
   - (iv) $((\neg q \to \neg p) \to (p \to q))$
   - (v) $((p \to q) \to (\neg p \lor q))$
   - (vi) $(\neg p \lor \neg\neg p)$
   - (vii) $((p \to q) \lor (q \to p))$
   - (viii) $(\neg(p \land q) \to (\neg p \lor \neg q))$
4. (전순서인 모형) $\mathcal{K} = (W, \preceq, V)$가 크립키 모형이고 $\preceq$가 전순서이면, 모든 논리식 $A$, $B$와 모든 $w \in W$에서 다음이 성립한다.
   - (i) $w \Vdash (\neg A \lor \neg\neg A)$
   - (ii) $w \Vdash ((A \to B) \lor (B \to A))$
   - (iii) $w \Vdash (\neg(A \land B) \to (\neg A \lor \neg B))$
:::

:::english
Let $A$, $B$ be formulas, let $\Gamma \subseteq \mathrm{Frm}$, and let $p$, $q$ be distinct propositional variables.

1. (Soundness for judgments) If $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$, then $\Gamma_0 \Vdash A$.
2. (Soundness) If $\Gamma \vdash_{\mathrm i} A$, then $\Gamma \Vdash A$. That is, if some world $w$ of some Kripke model has $w \Vdash \Gamma$ and $w \nVdash A$, then $\Gamma \nvdash_{\mathrm i} A$.
3. (Non-derivable formulas) None of the following is intuitionistically derivable. Each of (i)–(v) fails at a world of a model with two worlds, and each of (vi)–(viii) at a world of a model with three worlds.
   - (i) $(p \lor \neg p)$
   - (ii) $(\neg\neg p \to p)$
   - (iii) $(((p \to q) \to p) \to p)$
   - (iv) $((\neg q \to \neg p) \to (p \to q))$
   - (v) $((p \to q) \to (\neg p \lor q))$
   - (vi) $(\neg p \lor \neg\neg p)$
   - (vii) $((p \to q) \lor (q \to p))$
   - (viii) $(\neg(p \land q) \to (\neg p \lor \neg q))$
4. (Linear models) If $\mathcal{K} = (W, \preceq, V)$ is a Kripke model and $\preceq$ is a total order, then for all formulas $A$, $B$ and all $w \in W$:
   - (i) $w \Vdash (\neg A \lor \neg\neg A)$
   - (ii) $w \Vdash ((A \to B) \lor (B \to A))$
   - (iii) $w \Vdash (\neg(A \land B) \to (\neg A \lor \neg B))$
:::

## 직관

도출되지 않는다는 것을 보이기는 어렵습니다. 도출을 찾다가 실패한 것은 증거가 되지 않고, 있을 수 있는 도출은 끝이 없습니다. 건전성은 이 일을 그림 하나로 바꾸어 줍니다. 아홉 꼴의 규칙이 모두 "세계에서 참"이라는 성질을 보존하므로, 가정이 참인데 결론이 참이 아닌 세계를 하나만 그리면 도출은 있을 수 없습니다. 자물쇠의 모든 톱니를 시험하지 않고도 열쇠가 자물쇠보다 크다는 것만 재면 들어가지 않는다고 말할 수 있는 것과 같습니다.

(3)의 앞쪽 다섯은 세계 둘이면 깨집니다. 아래 세계에서는 아직 $p$를 모르고 위 세계에서 알게 되는 그림입니다. 뒤쪽 셋은 세계 둘로는 깨지지 않습니다. 두 세계가 위아래로 이어진 모형은 순서가 전순서여서 (4)에 걸리고, 두 세계가 이어져 있지 않으면 각각이 세계 하나인 모형과 같아서 역시 (4)에 걸립니다. 이 셋을 깨려면 미래가 갈라져야 합니다. 한 갈래에서는 $p$를 알게 되고 다른 갈래에서는 영영 알지 못하면, 갈라지기 전에는 $\neg p$도 $\neg\neg p$도 말할 수 없습니다.

고전 귀류 규칙이 왜 빠져야 하는지도 여기서 보입니다. $\neg p$를 가정해 거짓에 이른다는 것은 어느 미래에도 $\neg p$가 참이 아니라는 뜻, 곧 어느 미래에서도 언젠가 $p$를 알게 될 길이 있다는 뜻입니다. 지금 $p$를 안다는 뜻은 아닙니다.

## 증명

:::idea
(1)은 $\mathrm{Der}_{\mathrm i}$에 대한 귀납이다. 가정을 버리는 규칙 ${\to}\mathrm{I}$와 $\neg\mathrm{I}$에서는 위의 세계로 올라가야 하므로 [[kripke-model|크립키 모형]]의 단조성을 쓴다. (3)은 모형을 그려 확인하고, (4)는 $w$의 위에 있는 두 세계를 비교한다.
:::

:::hint
${\to}\mathrm{I}$의 경우: $w \Vdash \Gamma - \{A\}$이고 $w \preceq u$, $u \Vdash A$이면 $u \Vdash \Gamma$이다.
:::

:::hint
(4)에서 논리합이 $w$에서 참이 아니면 두 쪽이 깨지는 세계가 하나씩 있다. 둘 가운데 위에 있는 것을 본다.
:::

:::proof
"모형 (k)"는 [[kripke-model|크립키 모형]]의 (k)이다.

**(1)** 판단 $(\Gamma_0, A)$의 성질 "$\Gamma_0 \Vdash A$"를 $P$로 두고 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (2)(ii)의 귀납을 쓴다. 공리 $(\{A\}, A)$는 $w \Vdash \{A\}$이면 $w \Vdash A$이므로 $P$를 가진다. 규칙의 전제가 $P$를 가진다고 하고 전제의 맥락을 $\Gamma$, $\Delta$, $\Theta$로 쓴다. $w$를 크립키 모형의 세계로서 결론의 맥락의 원소가 모두 참인 것이라 하자. $w$에서 결론의 논리식이 참임을 보인다.

- $\land\mathrm{I}$: $w \Vdash \Gamma \cup \Delta$이므로 $w \Vdash A$이고 $w \Vdash B$이며, 모형 (1)(ii)에 의해 $w \Vdash (A \land B)$이다.
- $\land\mathrm{E}$: $w \Vdash \Gamma$이므로 $w \Vdash (A \land B)$이고, 모형 (1)(ii)에 의해 $w \Vdash A$이고 $w \Vdash B$이다.
- $\lor\mathrm{I}$: $w \Vdash \Gamma$이므로 첫째 꼴에서는 $w \Vdash A$, 둘째 꼴에서는 $w \Vdash B$이고, 모형 (1)(iii)에 의해 $w \Vdash (A \lor B)$이다.
- $\lor\mathrm{E}$: $w \Vdash \Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$이다. $w \Vdash \Gamma$이므로 $w \Vdash (A \lor B)$이고, $w \Vdash A$이거나 $w \Vdash B$이다. $w \Vdash A$이면 $w \Vdash \Delta$이므로 둘째 전제에서 $w \Vdash C$이다. $w \Vdash B$이면 $w \Vdash \Theta$이므로 셋째 전제에서 $w \Vdash C$이다.
- ${\to}\mathrm{I}$: $w \Vdash \Gamma - \{A\}$이다. $w \preceq u$이고 $u \Vdash A$이면 모형 (2)에 의해 $u \Vdash \Gamma - \{A\}$이므로 $u \Vdash \Gamma$이고, 전제에서 $u \Vdash B$이다. 모형 (1)(iv)에 의해 $w \Vdash (A \to B)$이다.
- ${\to}\mathrm{E}$: $w \Vdash \Gamma \cup \Delta$이므로 $w \Vdash (A \to B)$이고 $w \Vdash A$이다. $w \preceq w$이므로 모형 (1)(iv)에 의해 $w \Vdash B$이다.
- $\neg\mathrm{I}$: $w \Vdash \Gamma - \{A\}$이다. $w \preceq u$이고 $u \Vdash A$인 $u$가 있으면 모형 (2)에 의해 $u \Vdash \Gamma$이고, 전제에서 $u \Vdash \bot$인데 이것은 모형 (1)(i)과 어긋난다. 그런 $u$가 없으므로 모형 (1)(v)에 의해 $w \Vdash \neg A$이다.
- $\neg\mathrm{E}$: $w \Vdash \Gamma \cup \Delta$이면 $w \Vdash \neg A$이고 $w \Vdash A$인데, $w \preceq w$이므로 모형 (1)(v)와 어긋난다. 따라서 결론의 맥락의 원소가 모두 참인 세계가 없고, 결론은 $P$를 가진다.
- $\bot\mathrm{I}$: $w \Vdash \Gamma$이면 $w \Vdash \bot$인데 이것은 모형 (1)(i)과 어긋난다. 따라서 결론은 $P$를 가진다.

**(2)** $\Gamma \vdash_{\mathrm i} A$이면 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있다. $w \Vdash \Gamma$이면 $w \Vdash \Gamma_0$이고 (1)에 의해 $w \Vdash A$이다. 둘째 문장은 대우이다.

**(3)** (2)에 의해, 논리식마다 그것이 참이 아닌 세계를 하나씩 보이면 된다. 아래의 모형에서 적지 않은 명제 변수의 $V$는 $\emptyset$이다. 적은 $V$는 모두 위로 닫혀 있다.

먼저 $W = \{0, 1\}$이고 $0 \preceq 1$인 모형을 쓴다. $1$의 위에 있는 세계는 $1$뿐이다.

- (i) $V(p) = \{1\}$이면 $0 \nVdash p$이다. $0 \preceq 1$이고 $1 \Vdash p$이므로 $0 \nVdash \neg p$이다. 따라서 $0 \nVdash (p \lor \neg p)$이다.
- (ii) 같은 $V$에서 $0$과 $1$의 위에 모두 $1$이 있으므로 모형 (4)(ii)에 의해 $0 \Vdash \neg\neg p$이다. $0 \nVdash p$이므로 $0 \nVdash (\neg\neg p \to p)$이다.
- (iii) 같은 $V$에서($V(q) = \emptyset$) $1 \Vdash p$, $1 \nVdash q$이므로 $0 \nVdash (p \to q)$이고 $1 \nVdash (p \to q)$이다. 그래서 $0$의 위에 $(p \to q)$가 참인 세계가 없고 $0 \Vdash ((p \to q) \to p)$이다. $0 \nVdash p$이므로 $0 \nVdash (((p \to q) \to p) \to p)$이다.
- (iv) $V(p) = \{0, 1\}$, $V(q) = \{1\}$이라 하자. $1 \Vdash q$이므로 $0 \nVdash \neg q$이고 $1 \nVdash \neg q$이다. 그래서 $0 \Vdash (\neg q \to \neg p)$이다. $0 \Vdash p$이고 $0 \nVdash q$이므로 $0 \nVdash (p \to q)$이다. 따라서 (iv)의 논리식은 $0$에서 참이 아니다.
- (v) $V(p) = V(q) = \{1\}$이라 하자. $p$가 참인 세계는 $1$뿐이고 거기서 $q$가 참이므로 $0 \Vdash (p \to q)$이다. $1 \Vdash p$이므로 $0 \nVdash \neg p$이고, $0 \nVdash q$이다. 따라서 (v)의 논리식은 $0$에서 참이 아니다.

다음으로 $W = \{0, 1, 2\}$이고 $0 \preceq 1$, $0 \preceq 2$이며 $1$과 $2$는 비교 가능하지 않은 모형을 쓴다. $1$의 위에는 $1$뿐이고 $2$의 위에는 $2$뿐이다. $V(p) = \{1\}$, $V(q) = \{2\}$라 하자.

- (vi) $1 \Vdash p$이므로 $0 \nVdash \neg p$이다. $2 \nVdash p$이고 $2$의 위에 $2$뿐이므로 $2 \Vdash \neg p$이고, 따라서 $0 \nVdash \neg\neg p$이다.
- (vii) $1 \Vdash p$이고 $1 \nVdash q$이므로 $0 \nVdash (p \to q)$이다. $2 \Vdash q$이고 $2 \nVdash p$이므로 $0 \nVdash (q \to p)$이다.
- (viii) $p$와 $q$가 함께 참인 세계가 없으므로 $0 \Vdash \neg(p \land q)$이다. $1 \Vdash p$이므로 $0 \nVdash \neg p$이고, $2 \Vdash q$이므로 $0 \nVdash \neg q$이다. 따라서 (viii)의 논리식은 $0$에서 참이 아니다.

**(4)** $w \in W$라 하자. $\preceq$가 전순서이므로 $x, y \in W$이면 $x \preceq y$이거나 $y \preceq x$이다.

(i) $w \nVdash \neg A$이고 $w \nVdash \neg\neg A$라 하자. 모형 (1)(v)에 의해 $w \preceq x$, $x \Vdash A$인 $x$와 $w \preceq y$, $y \Vdash \neg A$인 $y$가 있다. $x \preceq y$이면 모형 (2)에 의해 $y \Vdash A$인데 $y \Vdash \neg A$와 어긋난다. $y \preceq x$이면 $y$의 위에 $A$가 참인 $x$가 있어 $y \Vdash \neg A$와 어긋난다.

(ii) $w \nVdash (A \to B)$이고 $w \nVdash (B \to A)$라 하자. 모형 (1)(iv)에 의해 $w \preceq x$, $x \Vdash A$, $x \nVdash B$인 $x$와 $w \preceq y$, $y \Vdash B$, $y \nVdash A$인 $y$가 있다. $x \preceq y$이면 모형 (2)에 의해 $y \Vdash A$이고, $y \preceq x$이면 $x \Vdash B$이다. 어느 쪽도 어긋난다.

(iii) $w \preceq u$이고 $u \Vdash \neg(A \land B)$라 하자. $u \nVdash \neg A$이고 $u \nVdash \neg B$이면 $u \preceq x$, $x \Vdash A$인 $x$와 $u \preceq y$, $y \Vdash B$인 $y$가 있다. $x$와 $y$ 가운데 위에 있는 것을 $z$라 하면($x \preceq y$이면 $z = y$, 아니면 $z = x$) $x \preceq z$, $y \preceq z$이므로 모형 (2)에 의해 $z \Vdash (A \land B)$이다. $u \preceq z$이므로 $u \Vdash \neg(A \land B)$와 어긋난다. 그러므로 $u \Vdash (\neg A \lor \neg B)$이고, 모형 (1)(iv)에 의해 (iii)이 성립한다.
:::

## 예시와 반례

:::example[가정이 있는 경우의 반례 모형]
$\{(p \lor q), \neg\neg p\} \nvdash_{\mathrm i} p$입니다. $W = \{0, 1\}$, $0 \preceq 1$, $V(p) = \{1\}$, $V(q) = \{0, 1\}$로 두면 $0 \Vdash q$이므로 $0 \Vdash (p \lor q)$이고, $0$과 $1$의 위에 $p$가 참인 $1$이 있으므로 $0 \Vdash \neg\neg p$입니다. 그런데 $0 \nVdash p$입니다. (2)의 둘째 문장이 결론을 줍니다.
:::

:::example[참이 아닌 세계를 찾는 차례]
$((p \to q) \to q)$에서 $(p \lor q)$가 직관주의로 도출되는지 봅시다. $0 \nVdash p$, $0 \nVdash q$이면서 $0 \Vdash ((p \to q) \to q)$여야 합니다. $0 \Vdash (p \to q)$이면 $0 \Vdash q$가 되어 안 되므로, $0$의 위에 $p$가 참이고 $q$가 참이 아닌 세계 $1$이 있어야 합니다. $V(p) = \{1\}$, $V(q) = \emptyset$으로 두면 $0$과 $1$에서 $(p \to q)$가 참이 아니므로 $0 \Vdash ((p \to q) \to q)$입니다. 그래서 $((p \to q) \to q) \nvdash_{\mathrm i} (p \lor q)$입니다.
:::

:::counterexample[고전 귀류 규칙은 세계에서의 참을 보존하지 않는다]
$\{\neg\neg p, \neg p\} \Vdash \bot$입니다. $\neg\neg p$와 $\neg p$가 함께 참인 세계가 없기 때문입니다. 이 판단에 $\bot\mathrm{C}$를 쓰면 맥락 $\{\neg\neg p\}$에서 $p$를 얻는데, (3)(ii)의 모형의 세계 $0$에서 $\neg\neg p$는 참이고 $p$는 참이 아니므로 $\{\neg\neg p\} \nVdash p$입니다. (1)의 귀납에 $\bot\mathrm{C}$의 경우를 더할 수 없는 까닭입니다. [[natural-deduction-propositional|명제 논리의 자연연역]]의 열 가지 꼴 가운데 나머지 아홉이 (1)에서 확인한 것입니다.
:::

:::counterexample[세계 둘을 위아래로 놓아서는 깨지지 않는 식]
$(\neg p \lor \neg\neg p)$가 참이 아닌 세계를 $0 \preceq 1$인 두 세계의 모형에서 찾으려 하면 실패합니다. 이 순서는 전순서이므로 (4)(i)에 의해 $V$를 어떻게 잡아도 두 세계에서 모두 참입니다. 그렇다고 이 논리식이 도출되는 것은 아닙니다. (3)(vi)이 갈라지는 모형으로 도출되지 않음을 보입니다. 모형 하나에서 참이라는 것은 도출의 근거가 되지 않습니다.
:::

## 확인 질문

:::check[(3)(iv)의 논리식은 도출되지 않는데, 자리를 바꾼 $((p \to q) \to (\neg q \to \neg p))$는 어떤가?]
이것은 도출됩니다. [[intuitionistic-laws-of-negation|부정의 법칙]]의 (3)(ii)와 연역 정리입니다. 그래서 (2)에 의해 모든 크립키 모형의 모든 세계에서 참입니다.
:::

:::check[크립키 모형의 어떤 세계 $w$에서 $w \Vdash \Gamma$이면 $\Gamma \nvdash_{\mathrm i} \bot$인가?]
그렇습니다. $w \nVdash \bot$이므로 (2)의 둘째 문장을 $A = \bot$으로 쓰면 됩니다. 이 논증은 진릿값 할당 하나로 무모순을 보이는 것과 같은 꼴입니다.
:::
