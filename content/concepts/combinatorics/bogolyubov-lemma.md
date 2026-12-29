---
title: 보고류보프의 보조정리
title_en: Bogolyubov's Lemma
aliases: [보골류보프의 보조정리, 보고류보프 보조정리, Bogolyubov's lemma, Bogolyubov lemma, Bogoliouboff lemma]
kind: lemma
field: combinatorics
msc: ["11B30", "11B13", "43A25"]
level: undergrad
summary: 법 N 의 정수의 공집합이 아닌 부분집합 B 의 밀도가 α 이면, B 의 원소 둘을 더하고 둘을 뺀 것 전체의 집합은 진동수가 α 의 제곱의 역수 개 이하이고 반지름이 4분의 1 인 보어 집합을 포함한다.
requires: [set, subset, finite-set, group, subgroup, integers-modulo-n, number-groups, square-root-exists, absolute-value, modulus-of-complex-number, complex-number, sum-over-a-finite-set, sumset, iterated-sumset, indicator-function, dual-group-of-finite-abelian-group, dual-group-examples, fourier-transform-on-finite-abelian-group, energy-and-fourier-transform, large-spectrum, bohr-set]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "3. The Bogolyubov-Chang argument, Proposition 3.1, p. 6 과 그 증명, pp. 8–9"
    checked: original
    note: "출처는 먼저 큰 스펙트럼 전체를 진동수 집합으로 하는 반지름 1/6 의 보어 집합이 2A − 2A 에 담긴다는 것을 보이고, 이어서 창의 정리로 진동수의 개수를 줄이는데 그 대신 반지름이 진동수의 개수에 반비례해 작아진다. 이 항목은 창의 정리를 쓰지 않고 앞의 꼴에서 멈춘다. 네제곱의 합을 큰 스펙트럼의 안과 밖으로 나누는 것은 같다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, 2A − 2A 안의 부분공간에 관한 설명, p. 21"
    checked: original
    note: "Green 은 유한체 위의 벡터공간에서 여차원이 밀도의 제곱의 역수의 상수배 이하인 부분공간을 얻는다고 적고 보고류보프의 방법이라고 부른다. 이 항목의 진동수의 개수도 밀도의 제곱의 역수 이하이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$이 자연수이고 $B$가 [[integers-modulo-n|법 N의 정수]] $\mathbb{Z}_N$의 공집합이 아닌 부분집합이며 $\alpha = \frac{|B|}{N}$이라 하자. $0 < \alpha \le 1$이다. $B^{+2,-2}$는 $b_1 + b_2 - b_3 - b_4$($b_1, b_2, b_3, b_4 \in B$) 꼴의 원소 전체의 집합, 곧 [[iterated-sumset|여러 겹 덧셈집합]]의 것이고, $\operatorname{Bohr}(\Gamma, \rho)$는 [[bohr-set|보어 집합]]의 것이다. 지시함수 $\chi_B$의 푸리에 변환은 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]], 지표 $\lambda_r$는 [[dual-group-examples|지표군의 예]]의 (1)의 것이다.
$$
\begin{aligned}
\Gamma = \{&r \in \mathbb{Z} : 0 \le r \le N - 1, \\
&|\widehat{\chi_B}(\lambda_r)| \ge \sqrt{\alpha}\,|B|\}
\end{aligned}
$$
로 두면 다음이 성립한다.

1. $0 \in \Gamma$이고 $|\Gamma| \le \frac{1}{\alpha^2}$이다.
2. $\operatorname{Bohr}(\Gamma, \frac{1}{4}) \subseteq B^{+2,-2}$이다.
3. (쓰는 방법의 수) $g \in \operatorname{Bohr}(\Gamma, \frac{1}{4})$이면, $b_1 + b_2 - b_3 - b_4 = g$인 $B$의 원소의 순서 있는 묶음 $(b_1, b_2, b_3, b_4)$는 $\frac{|B|^5}{N^2} = \alpha^2|B|^3$개 이상 있다.
:::

:::english
Let $N$ be a positive integer, let $B$ be a nonempty subset of $\mathbb{Z}_N$, the integers modulo $N$, and put $\alpha = \frac{|B|}{N}$, so that $0 < \alpha \le 1$. Here $B^{+2,-2}$ is the set of all elements of the form $b_1 + b_2 - b_3 - b_4$ with $b_1, b_2, b_3, b_4 \in B$, as in the entry on iterated sumsets, and $\operatorname{Bohr}(\Gamma, \rho)$ is as in the entry on Bohr sets. The Fourier transform of the indicator function $\chi_B$ is as in the entry on the Fourier transform on finite abelian groups, and the characters $\lambda_r$ are as in (1) of the entry on examples of dual groups. Put
$$
\begin{aligned}
\Gamma = \{&r \in \mathbb{Z} : 0 \le r \le N - 1, \\
&|\widehat{\chi_B}(\lambda_r)| \ge \sqrt{\alpha}\,|B|\}.
\end{aligned}
$$
Then the following hold.

1. $0 \in \Gamma$ and $|\Gamma| \le \frac{1}{\alpha^2}$.
2. $\operatorname{Bohr}(\Gamma, \frac{1}{4}) \subseteq B^{+2,-2}$.
3. (Number of representations) If $g \in \operatorname{Bohr}(\Gamma, \frac{1}{4})$, then there are at least $\frac{|B|^5}{N^2} = \alpha^2|B|^3$ ordered quadruples $(b_1, b_2, b_3, b_4)$ of elements of $B$ with $b_1 + b_2 - b_3 - b_4 = g$.
:::

## 직관

$B$를 여러 번 더하고 빼면 울퉁불퉁하던 집합이 점점 매끈해집니다. 원소 $g$를 $b_1 + b_2 - b_3 - b_4$로 쓰는 방법의 수는 푸리에 계수의 네제곱을 무게로 하는 파동들의 합입니다. 네제곱을 하면 큰 계수는 두드러지고 작은 계수는 거의 사라집니다. 그래서 큰 계수 몇 개만 신경 쓰면 됩니다.

큰 계수에 해당하는 진동수가 $\Gamma$입니다. $g$가 이 진동수들의 보어 집합에 들면 큰 파동들이 모두 $g$에서 $0$ 이상의 값을 갖습니다. 그 가운데 자명한 지표의 몫 $|B|^4$은 언제나 양수로 들어옵니다. 나머지 작은 파동들이 모두 반대로 작용해도 합한 크기가 $|B|^4$보다 작아서 뒤집지 못합니다.

진동수의 개수가 $N$이 아니라 밀도 $\alpha$로만 눌린다는 점이 중요합니다. $N$이 아무리 커도 밀도가 그대로이면 몇 개의 바퀴만 보면 되는 규칙적인 집합이 $B^{+2,-2}$ 안에 들어 있습니다.

## 증명

:::idea
쓰는 방법의 수를 푸리에 계수의 네제곱의 합으로 쓰고, 큰 스펙트럼에 드는 지표와 들지 않는 지표로 나누어 어림합니다.
:::

:::hint
문턱을 $\eta = \sqrt{\alpha}$로 하는 큰 스펙트럼 밖에서 $|\widehat{\chi_B}(\lambda)|^4$의 합은 $\alpha|B|^3(N - |B|) = |B|^4(1 - \alpha)$ 이하입니다.
:::

:::hint
$|\lambda(g)| = 1$이므로 $\operatorname{Re}\lambda(g) \ge -1$입니다. 큰 스펙트럼 안에서는 $\operatorname{Re}\lambda(g) \ge 0$입니다.
:::

:::proof
$\eta = \sqrt{\alpha}$라 하면 $0 < \eta \le 1$이고 $\eta^2 = \alpha$이다([[square-root-exists|제곱근의 존재]]의 (1), (2)). [[large-spectrum|큰 스펙트럼]] $\Lambda = \Lambda_\eta(B)$에 대하여 $\Gamma$는 $0 \le r \le N - 1$이고 $\lambda_r \in \Lambda$인 정수 $r$ 전체의 집합이다. 지표군의 예의 (1)의 (i)에 의해 $\Lambda$의 원소는 모두 어떤 $r \in \Gamma$에 대한 $\lambda_r$이다.

**(1)** 큰 스펙트럼의 (5)에 의해 $0 \in \Gamma$이고 $|\Gamma| = |\Lambda|$이다. 큰 스펙트럼의 (1)에 의해
$$
|\Lambda| \le \frac{N}{\eta^2\,|B|} = \frac{N}{\alpha\,|B|} = \frac{1}{\alpha^2}
$$
이다.

**(3)** $g \in \operatorname{Bohr}(\Gamma, \frac{1}{4})$이라 하고, $b_1 + b_2 - b_3 - b_4 = g$인 묶음의 개수를 $R$라 하자. [[energy-and-fourier-transform|덧셈 에너지와 푸리에 계수]]의 (1)을 $A = B$로 써서
$$
\begin{aligned}
N R &= \sum_{\lambda \in \Lambda} |\widehat{\chi_B}(\lambda)|^4 \operatorname{Re}\lambda(g) \\
&\quad + \sum_{\lambda \in \widehat{\mathbb{Z}_N} - \Lambda} |\widehat{\chi_B}(\lambda)|^4 \operatorname{Re}\lambda(g)
\end{aligned}
$$
를 얻는다.

(첫째 합) $\lambda \in \Lambda$이면 $\lambda = \lambda_r$인 $r \in \Gamma$가 있고, 보어 집합의 (4)에 의해 $\operatorname{Re}\lambda(g) \ge 0$이다. 따라서 모든 항이 $0$ 이상이다. 큰 스펙트럼의 (2)에 의해 $u_{\mathbb{Z}_N} \in \Lambda$이고, 그 항은 $|\widehat{\chi_B}(u_{\mathbb{Z}_N})|^4 \cdot 1 = |B|^4$이다(유한 아벨군 위의 푸리에 변환의 (3)). 그러므로 첫째 합은 $|B|^4$ 이상이다.

(둘째 합) $|\lambda(g)| = 1$이므로([[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (3)의 (i)) $\operatorname{Re}\lambda(g) \ge -1$이다. 큰 스펙트럼의 (4)의 (ii)에 의해 둘째 합은
$$
\begin{aligned}
&-\eta^2\,|B|^3\,(N - |B|) \\
&\quad = -\frac{|B|}{N}\,|B|^3\,(N - |B|) \\
&\quad = -|B|^4 + \frac{|B|^5}{N}
\end{aligned}
$$
이상이다.

두 어림을 더하면 $N R \ge \frac{|B|^5}{N}$이고, $R \ge \frac{|B|^5}{N^2}$이다. $\frac{|B|^5}{N^2} = \alpha^2|B|^3$이다.

**(2)** $g \in \operatorname{Bohr}(\Gamma, \frac{1}{4})$이면 (3)에 의해 $R \ge \alpha^2|B|^3 > 0$이므로 $g = b_1 + b_2 - b_3 - b_4$인 묶음이 있다. 곧 $g \in B^{+2,-2}$이다.
:::

## 예시와 반례

:::example[부분군에서는 두 집합이 같다]
$N = 6$이고 $B = \{[0], [2], [4]\}$라 합시다. $B$는 [[subgroup|부분군]]이고 $\alpha = \frac{1}{2}$입니다. $\widehat{\chi_B}(\lambda_r)$는 $r = 0, 3$에서 $3$이고 다른 $r$에서 $0$이므로 $\Gamma = \{0, 3\}$입니다. $\delta_{\mathbb{Z}}\bigl(\frac{3x}{6}\bigr) \le \frac{1}{4}$인 것은 $x$가 짝수일 때이므로 $\operatorname{Bohr}(\Gamma, \frac{1}{4}) = B$이고, $B^{+2,-2} = B$입니다. $|\Gamma| = 2$는 (1)의 어림 $4$보다 작습니다.
:::

:::counterexample[두 번만 더하고 빼면 모자랄 수 있다]
(2)의 $B^{+2,-2}$를 $B + (-B)$로 바꾼 말은 거짓입니다. $N = 6$, $B = \{[0], [1], [2]\}$라 합시다. $\alpha = \frac{1}{2}$이고 문턱은 $\sqrt{\frac{1}{2}} \cdot 3$이며 $2$보다 큽니다. $|\widehat{\chi_B}(\lambda_r)|$는 $r = 1, 5$에서 $2$, $r = 2, 4$에서 $0$, $r = 3$에서 $1$이므로 $\Gamma = \{0\}$이고 보어 집합은 $\mathbb{Z}_6$ 전체입니다. 그런데 $B + (-B)$에는 $[3]$이 없습니다. $B^{+2,-2}$는 $[3] = [2] + [1] - [0] - [0]$을 포함해 $\mathbb{Z}_6$ 전체입니다.
:::

## 확인 질문

:::check[$B = \mathbb{Z}_N$이면 보조정리는 무엇을 말하나요?]
$\alpha = 1$이므로 (1)에 의해 $\Gamma = \{0\}$입니다. 진동수 $0$은 아무 조건도 주지 않으므로 보어 집합은 $\mathbb{Z}_N$ 전체이고, (2)는 $\mathbb{Z}_N \subseteq \mathbb{Z}_N$입니다. (3)의 어림은 $N^3$인데, $b_1, b_2, b_3$을 마음대로 정하면 $b_4$가 하나로 정해지므로 정확한 값입니다.
:::

:::check[$B$의 원소가 하나이면 어떻게 되나요?]
$B = \{b\}$이면 모든 지표에서 $|\widehat{\chi_B}(\lambda)| = 1$이고 문턱은 $\sqrt{\alpha} \le 1$이므로 $\Gamma = \{0, 1, \dots, N - 1\}$입니다. $B^{+2,-2} = \{[0]\}$이므로 (2)에 의해 이 $\Gamma$의 보어 집합도 $\{[0]\}$입니다. $N^2$개까지 허락하는 (1)의 어림은 밀도가 아주 작을 때는 거의 쓸모가 없습니다.
:::
